import { NextResponse } from "next/server";
import {
  logRegistrationEvent,
  notifyRegistrationFailure,
  type RegistrationErrorCode,
} from "@/lib/registrationTelemetry";

// Google Apps Script Web App URL (authoritative persistence: logs RSVP to Google Sheet + confirmation email)
const DEFAULT_RSVP_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbwaaXnP5jFrHTBdqTEiG3AKq8YckkhlY73_HzhzvmEIm6xTDEuHPipidsU0uWQl38a4Iw/exec";

const WEBHOOK_TIMEOUT_MS = 10000;
const NOTIFICATION_TIMEOUT_MS = 6000;
const DEDUP_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Server-side idempotency cache to prevent duplicate saves on client retries
const recentSubmissions = new Map<
  string,
  { rsvpCode: string; timestamp: number }
>();

function pruneOldSubmissions() {
  const now = Date.now();
  for (const [key, entry] of recentSubmissions.entries()) {
    if (now - entry.timestamp > DEDUP_TTL_MS) {
      recentSubmissions.delete(key);
    }
  }
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function failResponse(params: {
  status: number;
  errorCode: RegistrationErrorCode;
  error: string;
  submissionId?: string;
  startedAt: number;
  upstreamStatus?: number;
  detail?: string;
}) {
  const entry = {
    route: "/api/rsvp" as const,
    outcome: "failure" as const,
    httpStatus: params.status,
    errorCode: params.errorCode,
    backend: "google_sheets_rsvp_webhook",
    submissionId: params.submissionId,
    durationMs: Date.now() - params.startedAt,
    upstreamStatus: params.upstreamStatus,
    detail: params.detail,
  };
  logRegistrationEvent(entry);
  if (params.status >= 500) {
    await notifyRegistrationFailure(entry);
  }
  return NextResponse.json(
    {
      success: false,
      saved: false,
      errorCode: params.errorCode,
      error: params.error,
    },
    { status: params.status }
  );
}

/**
 * Read-only health/configuration diagnostic (exposes zero secrets, URLs, or PII).
 */
export async function GET() {
  const webhookUrl =
    process.env.GOOGLE_SHEETS_RSVP_WEBHOOK_URL?.trim() ||
    DEFAULT_RSVP_WEBHOOK_URL;
  let webhookHost: string | null = null;
  try {
    webhookHost = new URL(webhookUrl).hostname;
  } catch {
    webhookHost = "invalid_url";
  }
  return NextResponse.json({
    ok: true,
    configured: true,
    backend: "google_sheets_rsvp_webhook",
    webhookHost,
    usingCustomEnvWebhook: Boolean(process.env.GOOGLE_SHEETS_RSVP_WEBHOOK_URL?.trim()),
    alertingConfigured: Boolean(process.env.ALERT_WEBHOOK_URL?.trim()),
  });
}

export async function POST(request: Request) {
  const startedAt = Date.now();

  try {
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return failResponse({
        status: 400,
        errorCode: "INVALID_JSON",
        error: "Invalid JSON payload.",
        startedAt,
      });
    }

    const rsvpCode = String(body.rsvpCode || "").trim();
    const submissionId = String(body.submissionId || rsvpCode || "").trim();
    const eventId = String(body.eventId || "event").trim();
    const eventTitle = String(body.eventTitle || "Church Event").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const adults = Math.max(1, Number(body.adults) || 1);
    const children = Math.max(0, Number(body.children) || 0);
    const totalHeadcount = adults + children;
    const reminderOptIn = Boolean(body.reminderOptIn);
    const meetAtEntrance = Boolean(body.meetAtEntrance);

    if (!name || !email || !/^\S+@\S+\.\S+$/.test(email)) {
      return failResponse({
        status: 400,
        errorCode: "VALIDATION_ERROR",
        error: "A valid name and email address are required.",
        submissionId,
        startedAt,
      });
    }

    pruneOldSubmissions();

    // Prevent duplicate registrations during retries using submissionId
    if (submissionId && recentSubmissions.has(submissionId)) {
      const existing = recentSubmissions.get(submissionId)!;
      logRegistrationEvent({
        route: "/api/rsvp",
        outcome: "duplicate",
        httpStatus: 200,
        submissionId,
        durationMs: Date.now() - startedAt,
      });
      return NextResponse.json({
        success: true,
        saved: true,
        duplicate: true,
        rsvpCode: existing.rsvpCode,
        submissionId,
        message: "Registration already recorded.",
      });
    }

    const brisbaneTime = new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Brisbane",
    });

    const webhookUrl =
      process.env.GOOGLE_SHEETS_RSVP_WEBHOOK_URL?.trim() ||
      DEFAULT_RSVP_WEBHOOK_URL;

    // 1. Authoritative persistence via Google Sheets / Apps Script webhook
    try {
      const webhookRes = await fetchWithTimeout(
        webhookUrl,
        {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            submissionId,
            rsvpCode,
            eventId,
            eventTitle,
            name,
            email,
            phone: phone || "Not provided",
            adults,
            children,
            totalHeadcount,
            reminderOptIn,
            meetAtEntrance,
            submittedAt: brisbaneTime,
          }),
        },
        WEBHOOK_TIMEOUT_MS
      );

      const rawText = await webhookRes.text();
      if (!webhookRes.ok) {
        return failResponse({
          status: 502,
          errorCode: "UPSTREAM_HTTP_ERROR",
          error: "Could not save your RSVP right now. Please try again.",
          submissionId,
          startedAt,
          upstreamStatus: webhookRes.status,
          detail: `RSVP webhook HTTP ${webhookRes.status}`,
        });
      }

      // Inspect JSON error responses (Apps Script sometimes returns HTTP 200 with { result: "error" })
      try {
        const parsed = JSON.parse(rawText);
        if (
          parsed &&
          (parsed.success === false ||
            parsed.ok === false ||
            parsed.result === "error" ||
            parsed.status === "error" ||
            Boolean(parsed.error))
        ) {
          return failResponse({
            status: 502,
            errorCode: "UPSTREAM_APP_ERROR",
            error: "Registration could not be saved. Please try again.",
            submissionId,
            startedAt,
            upstreamStatus: webhookRes.status,
            detail: "RSVP webhook reported application error",
          });
        }
      } catch {
        // Non-JSON 2xx response (e.g. plain text "OK"); reject obvious HTML error pages
        if (
          /<html/i.test(rawText) &&
          /(error|exception|not found|denied|script function not found)/i.test(rawText)
        ) {
          return failResponse({
            status: 502,
            errorCode: "UPSTREAM_APP_ERROR",
            error:
              "Registration service returned an invalid response. Please try again.",
            submissionId,
            startedAt,
            upstreamStatus: webhookRes.status,
            detail: "RSVP webhook returned HTML error page",
          });
        }
      }
    } catch (err: unknown) {
      const isTimeout = err instanceof Error && err.name === "AbortError";
      return failResponse({
        status: isTimeout ? 504 : 502,
        errorCode: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_NETWORK_ERROR",
        error: isTimeout
          ? "The registration request timed out. Please try again."
          : "Network error while saving your RSVP. Please try again.",
        submissionId,
        startedAt,
        detail: err instanceof Error ? err.message : "Unknown fetch error",
      });
    }

    // Record idempotency key immediately after authoritative persistence succeeds
    if (submissionId) {
      recentSubmissions.set(submissionId, {
        rsvpCode: rsvpCode || submissionId,
        timestamp: Date.now(),
      });
    }

    // 2. Optional backup notification webhooks ONLY if explicitly configured via env
    // (formsubmit.co is offline/NXDOMAIN so dead default calls have been removed)
    let notificationWarning = false;
    const disableOptionalNotifications =
      process.env.DISABLE_OPTIONAL_NOTIFICATIONS === "true";
    const optionalNotifyUrls = [
      process.env.RSVP_FORMSUBMIT_PASTOR_URL?.trim(),
      process.env.RSVP_FORMSUBMIT_INFO_URL?.trim(),
    ].filter((u): u is string => Boolean(u));

    if (!disableOptionalNotifications && optionalNotifyUrls.length > 0) {
      const entranceTag = meetAtEntrance ? " [Meet at Entrance]" : "";
      const payload = {
        _subject: `Event RSVP [${rsvpCode}]${entranceTag}: ${totalHeadcount} guests (${adults} Adults, ${children} Children) - ${name}`,
        _template: "table",
        _replyto: email,
        RSVP_CheckIn_Code: rsvpCode,
        Event: eventTitle,
        Name: name,
        Email: email,
        Phone: phone || "Not provided",
        Adults: String(adults),
        Children: String(children),
        Total_Number_of_Guests: String(totalHeadcount),
        Day_Before_Reminder: reminderOptIn ? "Yes" : "No",
        Meet_At_Entrance: meetAtEntrance
          ? "Yes — Coming alone and would appreciate someone meeting them at the entrance"
          : "No",
        Submitted_At_Brisbane: brisbaneTime,
      };

      const notificationResults = await Promise.allSettled(
        optionalNotifyUrls.map((url) =>
          fetchWithTimeout(
            url,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(payload),
            },
            NOTIFICATION_TIMEOUT_MS
          )
        )
      );

      const anyNotificationFailed = notificationResults.some(
        (r) => r.status === "rejected" || (r.status === "fulfilled" && !r.value.ok)
      );
      if (anyNotificationFailed) {
        notificationWarning = true;
        logRegistrationEvent({
          route: "/api/rsvp",
          outcome: "warning",
          httpStatus: 200,
          backend: "optional_notification",
          submissionId,
          detail: "RSVP saved, optional backup notification failed",
        });
      }
    }

    logRegistrationEvent({
      route: "/api/rsvp",
      outcome: "success",
      httpStatus: 200,
      backend: "google_sheets_rsvp_webhook",
      submissionId,
      durationMs: Date.now() - startedAt,
    });

    return NextResponse.json({
      success: true,
      saved: true,
      duplicate: false,
      rsvpCode,
      submissionId,
      notificationWarning,
      message: "RSVP recorded successfully.",
    });
  } catch (error) {
    return failResponse({
      status: 500,
      errorCode: "INTERNAL_ERROR",
      error: "Internal Server Error",
      startedAt,
      detail: error instanceof Error ? error.message : "Unhandled exception",
    });
  }
}
