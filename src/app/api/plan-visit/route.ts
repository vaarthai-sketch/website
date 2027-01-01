import { NextResponse } from "next/server";
import {
  logRegistrationEvent,
  notifyRegistrationFailure,
  type RegistrationErrorCode,
} from "@/lib/registrationTelemetry";

const BACKEND_TIMEOUT_MS = 10000;
const NOTIFICATION_TIMEOUT_MS = 6000;
const DEDUP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const DATE_YYYY_MM_DD = /^\d{4}-\d{2}-\d{2}$/;

// Server-side idempotency cache to prevent duplicate visit registrations during retries
const recentVisitSubmissions = new Map<string, number>();

function pruneOldVisits() {
  const now = Date.now();
  for (const [key, ts] of recentVisitSubmissions.entries()) {
    if (now - ts > DEDUP_TTL_MS) {
      recentVisitSubmissions.delete(key);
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

function isErrorPayload(rawText: string): boolean {
  try {
    const parsed = JSON.parse(rawText);
    if (
      parsed &&
      (parsed.success === false ||
        parsed.success === "false" ||
        parsed.ok === false ||
        parsed.result === "error" ||
        parsed.status === "error" ||
        Boolean(parsed.error))
    ) {
      return true;
    }
    return false;
  } catch {
    return (
      /<html/i.test(rawText) &&
      /(error|exception|not found|denied|script function not found)/i.test(rawText)
    );
  }
}

async function sendViaResend(params: {
  apiKey: string;
  to: string[];
  from: string;
  replyTo: string;
  subject: string;
  html: string;
  timeoutMs: number;
}): Promise<{ ok: boolean; status: number; detail?: string }> {
  const res = await fetchWithTimeout(
    "https://api.resend.com/emails",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: params.from,
        to: params.to,
        reply_to: params.replyTo,
        subject: params.subject,
        html: params.html,
      }),
    },
    params.timeoutMs
  );
  const rawText = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, detail: rawText.slice(0, 200) };
  }
  return { ok: true, status: res.status };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function failResponse(params: {
  status: number;
  errorCode: RegistrationErrorCode;
  error: string;
  backend?: string;
  submissionId?: string;
  language?: string;
  startedAt: number;
  upstreamStatus?: number;
  detail?: string;
}) {
  const entry = {
    route: "/api/plan-visit" as const,
    outcome: "failure" as const,
    httpStatus: params.status,
    errorCode: params.errorCode,
    backend: params.backend,
    submissionId: params.submissionId,
    language: params.language,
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

function getSafeHost(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    return new URL(rawUrl).hostname;
  } catch {
    return "invalid_url";
  }
}

/**
 * Read-only health/configuration diagnostic (exposes zero secrets, URLs, or PII).
 */
export async function GET() {
  const sheetsUrl = process.env.GOOGLE_SHEETS_VISIT_WEBHOOK_URL?.trim();
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const customUrl = process.env.PLAN_VISIT_FORMSUBMIT_URL?.trim();

  const backend = sheetsUrl
    ? "google_sheets_webhook"
    : hasResend
      ? "resend_email"
      : customUrl
        ? "custom_webhook"
        : "none";

  return NextResponse.json({
    ok: backend !== "none",
    configured: backend !== "none",
    backend,
    webhookHost: sheetsUrl
      ? getSafeHost(sheetsUrl)
      : customUrl
        ? getSafeHost(customUrl)
        : null,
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

    const submissionId = String(body.submissionId || "").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const plannedDate = String(body.plannedDate || "").trim();
    // Accept adultsCount and kidsCount as strings or numbers
    const adultsCount = String(body.adultsCount ?? "1").trim() || "1";
    const kidsCount = String(body.kidsCount ?? "0").trim() || "0";
    const kidsAges = String(body.kidsAges || "").trim();
    const specialNeeds = String(body.specialNeeds || "").trim();
    const language = body.language === "en" ? "en" : "ta";

    if (
      !name ||
      !email ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      !phone ||
      !plannedDate ||
      !DATE_YYYY_MM_DD.test(plannedDate)
    ) {
      return failResponse({
        status: 400,
        errorCode: "VALIDATION_ERROR",
        error: "Name, valid email, phone, and planned date (YYYY-MM-DD) are required.",
        submissionId,
        language,
        startedAt,
      });
    }

    pruneOldVisits();

    // Idempotent duplicate check: repeated submissionId returns success without duplicate write
    if (submissionId && recentVisitSubmissions.has(submissionId)) {
      logRegistrationEvent({
        route: "/api/plan-visit",
        outcome: "duplicate",
        httpStatus: 200,
        submissionId,
        language,
        durationMs: Date.now() - startedAt,
      });
      return NextResponse.json({
        success: true,
        saved: true,
        duplicate: true,
        submissionId,
        message: "Visit registration already recorded.",
      });
    }

    const brisbaneTime = new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Brisbane",
    });

    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_VISIT_WEBHOOK_URL?.trim();
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const customWebhookUrl = process.env.PLAN_VISIT_FORMSUBMIT_URL?.trim();

    const toEmails = (
      process.env.PLAN_VISIT_TO_EMAIL ||
      "pastor@vaarthai.org.au,info@vaarthai.org.au"
    )
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);
    const fromEmail =
      process.env.PLAN_VISIT_FROM_EMAIL?.trim() ||
      "Vaarthai Website <onboarding@resend.dev>";

    const subject =
      language === "en"
        ? `[Plan Your Visit - EN] New Visitor Registration - ${name} (${plannedDate})`
        : `[Plan Your Visit] புதிய வருகை பதிவு - ${name} (${plannedDate})`;

    const emailHtml = `
      <div style="font-family:sans-serif;max-width:560px;color:#1c1917">
        <h2 style="color:#0F172A">New Plan Your Visit Registration</h2>
        <table style="border-collapse:collapse;width:100%;font-size:14px">
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Name</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Email</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Phone</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Planned Date</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(plannedDate)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Adults</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(adultsCount)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Children</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(kidsCount)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Kids Ages</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(kidsAges || "N/A")}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Special Needs</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(specialNeeds || "N/A")}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Language</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${language.toUpperCase()}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Submitted (Brisbane)</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(brisbaneTime)}</td></tr>
          <tr><td style="padding:6px 8px;border:1px solid #e7e5e4"><strong>Submission ID</strong></td><td style="padding:6px 8px;border:1px solid #e7e5e4">${escapeHtml(submissionId || "N/A")}</td></tr>
        </table>
      </div>
    `;

    let notificationWarning = false;
    let authoritativeBackend = "";

    if (sheetsWebhookUrl) {
      authoritativeBackend = "google_sheets_webhook";
      try {
        const sheetsRes = await fetchWithTimeout(
          sheetsWebhookUrl,
          {
            method: "POST",
            redirect: "follow",
            // text/plain;charset=utf-8 avoids CORS/redirect header stripping on Google Apps Script
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              recordType: "plan_visit",
              submissionId,
              name,
              email,
              phone,
              plannedDate,
              adultsCount,
              kidsCount,
              kidsAges,
              specialNeeds,
              language,
              submittedAt: brisbaneTime,
            }),
          },
          BACKEND_TIMEOUT_MS
        );

        const rawText = await sheetsRes.text();
        if (!sheetsRes.ok) {
          return failResponse({
            status: 502,
            errorCode: "UPSTREAM_HTTP_ERROR",
            error: "Could not save your visit registration. Please try again.",
            backend: authoritativeBackend,
            submissionId,
            language,
            startedAt,
            upstreamStatus: sheetsRes.status,
            detail: `Webhook HTTP ${sheetsRes.status}`,
          });
        }
        if (isErrorPayload(rawText)) {
          return failResponse({
            status: 502,
            errorCode: "UPSTREAM_APP_ERROR",
            error: "Could not save your visit registration. Please try again.",
            backend: authoritativeBackend,
            submissionId,
            language,
            startedAt,
            upstreamStatus: sheetsRes.status,
            detail: "Webhook returned application error payload",
          });
        }
      } catch (err: unknown) {
        const isTimeout = err instanceof Error && err.name === "AbortError";
        return failResponse({
          status: isTimeout ? 504 : 502,
          errorCode: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_NETWORK_ERROR",
          error: isTimeout
            ? "The registration request timed out. Please try again."
            : "Network error while saving your visit registration. Please try again.",
          backend: authoritativeBackend,
          submissionId,
          language,
          startedAt,
          detail: err instanceof Error ? err.message : "Unknown fetch error",
        });
      }

      if (submissionId) {
        recentVisitSubmissions.set(submissionId, Date.now());
      }

      // Optional backup email notification via Resend or custom webhook (never fails an already saved registration)
      if (process.env.DISABLE_OPTIONAL_NOTIFICATIONS !== "true") {
        if (resendApiKey) {
          try {
            const emailResult = await sendViaResend({
              apiKey: resendApiKey,
              to: toEmails,
              from: fromEmail,
              replyTo: email,
              subject,
              html: emailHtml,
              timeoutMs: NOTIFICATION_TIMEOUT_MS,
            });
            if (!emailResult.ok) {
              notificationWarning = true;
              logRegistrationEvent({
                route: "/api/plan-visit",
                outcome: "warning",
                httpStatus: 200,
                backend: "resend_optional",
                submissionId,
                language,
                upstreamStatus: emailResult.status,
                detail: "Saved to Sheets; optional Resend notification failed",
              });
            }
          } catch {
            notificationWarning = true;
            logRegistrationEvent({
              route: "/api/plan-visit",
              outcome: "warning",
              httpStatus: 200,
              backend: "resend_optional",
              submissionId,
              language,
              detail: "Saved to Sheets; optional Resend notification threw network error",
            });
          }
        } else if (customWebhookUrl) {
          try {
            const notifyRes = await fetchWithTimeout(
              customWebhookUrl,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify({
                  _subject: subject,
                  Name: name,
                  Email: email,
                  Phone: phone,
                  PlannedDate: plannedDate,
                  Adults: adultsCount,
                  Kids: kidsCount,
                  KidsAges: kidsAges || "N/A",
                  SpecialNeeds: specialNeeds || "N/A",
                  SubmittedAt: brisbaneTime,
                  _template: "table",
                  _replyto: email,
                }),
              },
              NOTIFICATION_TIMEOUT_MS
            );
            if (!notifyRes.ok) {
              notificationWarning = true;
            }
          } catch {
            notificationWarning = true;
          }
        }
      }
    } else if (resendApiKey) {
      authoritativeBackend = "resend_email";
      try {
        const emailResult = await sendViaResend({
          apiKey: resendApiKey,
          to: toEmails,
          from: fromEmail,
          replyTo: email,
          subject,
          html: emailHtml,
          timeoutMs: BACKEND_TIMEOUT_MS,
        });
        if (!emailResult.ok) {
          return failResponse({
            status: 502,
            errorCode: "UPSTREAM_HTTP_ERROR",
            error: "Could not submit your visit registration. Please try again.",
            backend: authoritativeBackend,
            submissionId,
            language,
            startedAt,
            upstreamStatus: emailResult.status,
            detail: `Resend HTTP ${emailResult.status}`,
          });
        }
      } catch (err: unknown) {
        const isTimeout = err instanceof Error && err.name === "AbortError";
        return failResponse({
          status: isTimeout ? 504 : 502,
          errorCode: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_NETWORK_ERROR",
          error: isTimeout
            ? "The registration request timed out. Please try again."
            : "Network error while submitting your visit registration. Please try again.",
          backend: authoritativeBackend,
          submissionId,
          language,
          startedAt,
          detail: err instanceof Error ? err.message : "Resend fetch error",
        });
      }

      if (submissionId) {
        recentVisitSubmissions.set(submissionId, Date.now());
      }
    } else if (customWebhookUrl) {
      authoritativeBackend = "custom_webhook";
      try {
        const res = await fetchWithTimeout(
          customWebhookUrl,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              submissionId,
              name,
              email,
              phone,
              plannedDate,
              adultsCount,
              kidsCount,
              kidsAges,
              specialNeeds,
              language,
              submittedAt: brisbaneTime,
            }),
          },
          BACKEND_TIMEOUT_MS
        );
        const rawText = await res.text();
        if (!res.ok || isErrorPayload(rawText)) {
          return failResponse({
            status: 502,
            errorCode: res.ok ? "UPSTREAM_APP_ERROR" : "UPSTREAM_HTTP_ERROR",
            error: "Could not submit your visit registration. Please try again.",
            backend: authoritativeBackend,
            submissionId,
            language,
            startedAt,
            upstreamStatus: res.status,
          });
        }
      } catch (err: unknown) {
        const isTimeout = err instanceof Error && err.name === "AbortError";
        return failResponse({
          status: isTimeout ? 504 : 502,
          errorCode: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_NETWORK_ERROR",
          error: isTimeout
            ? "The registration request timed out. Please try again."
            : "Network error while submitting your visit registration. Please try again.",
          backend: authoritativeBackend,
          submissionId,
          language,
          startedAt,
          detail: err instanceof Error ? err.message : "Webhook fetch error",
        });
      }

      if (submissionId) {
        recentVisitSubmissions.set(submissionId, Date.now());
      }
    } else {
      return failResponse({
        status: 503,
        errorCode: "BACKEND_NOT_CONFIGURED",
        error:
          "Visit registration backend is not configured. Please configure GOOGLE_SHEETS_VISIT_WEBHOOK_URL or RESEND_API_KEY.",
        backend: "none",
        submissionId,
        language,
        startedAt,
        detail:
          "Neither GOOGLE_SHEETS_VISIT_WEBHOOK_URL, RESEND_API_KEY, nor PLAN_VISIT_FORMSUBMIT_URL is set (formsubmit.co is offline/NXDOMAIN).",
      });
    }

    logRegistrationEvent({
      route: "/api/plan-visit",
      outcome: "success",
      httpStatus: 200,
      backend: authoritativeBackend,
      submissionId,
      language,
      durationMs: Date.now() - startedAt,
    });

    return NextResponse.json({
      success: true,
      saved: true,
      duplicate: false,
      submissionId,
      notificationWarning,
      message: "Successfully submitted visit plan.",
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
