import { NextResponse } from "next/server";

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

export async function POST(request: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, saved: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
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
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: "A valid name and email address are required.",
        },
        { status: 400 }
      );
    }

    pruneOldSubmissions();

    // Prevent duplicate registrations during retries using submissionId
    if (submissionId && recentSubmissions.has(submissionId)) {
      const existing = recentSubmissions.get(submissionId)!;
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
      process.env.GOOGLE_SHEETS_RSVP_WEBHOOK_URL || DEFAULT_RSVP_WEBHOOK_URL;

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
        console.error(
          `RSVP webhook HTTP error ${webhookRes.status}:`,
          rawText.slice(0, 300)
        );
        return NextResponse.json(
          {
            success: false,
            saved: false,
            error: "Could not save your RSVP right now. Please try again.",
          },
          { status: 502 }
        );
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
          console.error("RSVP webhook reported application error:", parsed);
          return NextResponse.json(
            {
              success: false,
              saved: false,
              error: "Registration could not be saved. Please try again.",
            },
            { status: 502 }
          );
        }
      } catch {
        // Non-JSON 2xx response (e.g. plain text "OK"); reject obvious HTML error pages
        if (/<html/i.test(rawText) && /(error|exception|not found|denied)/i.test(rawText)) {
          console.error("RSVP webhook returned HTML error page");
          return NextResponse.json(
            {
              success: false,
              saved: false,
              error: "Registration service returned an invalid response. Please try again.",
            },
            { status: 502 }
          );
        }
      }
    } catch (err: unknown) {
      const isTimeout = err instanceof Error && err.name === "AbortError";
      console.error(
        isTimeout
          ? "RSVP webhook timed out"
          : "Failed to call GOOGLE_SHEETS_RSVP_WEBHOOK_URL:",
        err
      );
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: isTimeout
            ? "The registration request timed out. Please try again."
            : "Network error while saving your RSVP. Please try again.",
        },
        { status: isTimeout ? 504 : 502 }
      );
    }

    // Record idempotency key immediately after authoritative persistence succeeds
    if (submissionId) {
      recentSubmissions.set(submissionId, {
        rsvpCode: rsvpCode || submissionId,
        timestamp: Date.now(),
      });
    }

    // 2. Optional backup notification emails via FormSubmit (must NOT fail an already saved registration)
    let notificationWarning = false;
    const disableOptionalNotifications =
      process.env.DISABLE_OPTIONAL_NOTIFICATIONS === "true";

    if (!disableOptionalNotifications) {
      const entranceTag = meetAtEntrance ? " [Meet at Entrance]" : "";
      const payload = {
        _subject: `Event RSVP [${rsvpCode}]${entranceTag}: ${totalHeadcount} guests (${adults} Adults, ${children} Children) - ${name}`,
        _template: "table",
        _replyto: email,
        _cc: "info@vaarthai.org.au",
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

      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://www.vaarthai.org.au",
        Referer: `https://www.vaarthai.org.au/events/${eventId}`,
      };

      const pastorNotifyUrl =
        process.env.RSVP_FORMSUBMIT_PASTOR_URL ||
        "https://formsubmit.co/ajax/pastor@vaarthai.org.au";
      const infoNotifyUrl =
        process.env.RSVP_FORMSUBMIT_INFO_URL ||
        "https://formsubmit.co/ajax/info@vaarthai.org.au";

      const notificationResults = await Promise.allSettled([
        fetchWithTimeout(
          pastorNotifyUrl,
          {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
          },
          NOTIFICATION_TIMEOUT_MS
        ),
        fetchWithTimeout(
          infoNotifyUrl,
          {
            method: "POST",
            headers,
            body: JSON.stringify({
              ...payload,
              _cc: "pastor@vaarthai.org.au",
            }),
          },
          NOTIFICATION_TIMEOUT_MS
        ),
      ]);

      const anyNotificationFailed = notificationResults.some(
        (r) => r.status === "rejected" || (r.status === "fulfilled" && !r.value.ok)
      );
      if (anyNotificationFailed) {
        notificationWarning = true;
        console.warn("RSVP saved, but optional backup notification had a non-fatal error.");
      }
    }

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
    console.error("Error processing RSVP:", error);
    return NextResponse.json(
      { success: false, saved: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
