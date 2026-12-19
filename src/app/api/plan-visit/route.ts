import { NextResponse } from "next/server";

const BACKEND_TIMEOUT_MS = 10000;
const NOTIFICATION_TIMEOUT_MS = 6000;
const DEDUP_TTL_MS = 10 * 60 * 1000; // 10 minutes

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
    return /<html/i.test(rawText) && /(error|exception|not found|denied)/i.test(rawText);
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

    const submissionId = String(body.submissionId || "").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const plannedDate = String(body.plannedDate || "").trim();
    const adultsCount = String(body.adultsCount || "1").trim();
    const kidsCount = String(body.kidsCount || "0").trim();
    const kidsAges = String(body.kidsAges || "").trim();
    const specialNeeds = String(body.specialNeeds || "").trim();
    const language = body.language === "en" ? "en" : "ta";

    if (!name || !email || !/^\S+@\S+\.\S+$/.test(email) || !phone || !plannedDate) {
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: "Name, valid email, phone, and planned date are required.",
        },
        { status: 400 }
      );
    }

    pruneOldVisits();

    if (submissionId && recentVisitSubmissions.has(submissionId)) {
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

    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_VISIT_WEBHOOK_URL;
    const formSubmitUrl =
      process.env.PLAN_VISIT_FORMSUBMIT_URL ||
      "https://formsubmit.co/ajax/info@vaarthai.org.au";

    const emailPayload = {
      _subject:
        language === "en"
          ? `[Plan Your Visit - EN] New Visitor Registration - ${name} (${plannedDate})`
          : `[Plan Your Visit] புதிய வருகை பதிவு - ${name} (${plannedDate})`,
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
    };

    let notificationWarning = false;

    if (sheetsWebhookUrl) {
      // Authoritative persistence = Google Sheets webhook
      try {
        const sheetsRes = await fetchWithTimeout(
          sheetsWebhookUrl,
          {
            method: "POST",
            redirect: "follow",
            headers: { "Content-Type": "application/json" },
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

        const rawText = await sheetsRes.text();
        if (!sheetsRes.ok || isErrorPayload(rawText)) {
          console.error(
            `Plan Visit Sheets webhook failed (${sheetsRes.status}):`,
            rawText.slice(0, 300)
          );
          return NextResponse.json(
            {
              success: false,
              saved: false,
              error: "Could not save your visit registration. Please try again.",
            },
            { status: 502 }
          );
        }
      } catch (err: unknown) {
        const isTimeout = err instanceof Error && err.name === "AbortError";
        console.error("Plan Visit Sheets webhook error:", err);
        return NextResponse.json(
          {
            success: false,
            saved: false,
            error: isTimeout
              ? "The registration request timed out. Please try again."
              : "Network error while saving your visit registration. Please try again.",
          },
          { status: isTimeout ? 504 : 502 }
        );
      }

      if (submissionId) {
        recentVisitSubmissions.set(submissionId, Date.now());
      }

      // Optional notification via FormSubmit (never fails an already saved registration)
      if (process.env.DISABLE_OPTIONAL_NOTIFICATIONS !== "true") {
        try {
          const emailRes = await fetchWithTimeout(
            formSubmitUrl,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Origin: "https://www.vaarthai.org.au",
                Referer: `https://www.vaarthai.org.au${language === "en" ? "/en" : ""}/plan-your-visit`,
              },
              body: JSON.stringify(emailPayload),
            },
            NOTIFICATION_TIMEOUT_MS
          );
          if (!emailRes.ok) {
            notificationWarning = true;
            console.warn("Plan Visit saved to Sheets, optional email returned:", emailRes.status);
          }
        } catch (err) {
          notificationWarning = true;
          console.warn("Plan Visit saved to Sheets, optional email failed:", err);
        }
      }
    } else {
      // Authoritative persistence = FormSubmit email backend when Sheets webhook is not configured
      try {
        const emailRes = await fetchWithTimeout(
          formSubmitUrl,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Origin: "https://www.vaarthai.org.au",
              Referer: `https://www.vaarthai.org.au${language === "en" ? "/en" : ""}/plan-your-visit`,
            },
            body: JSON.stringify(emailPayload),
          },
          BACKEND_TIMEOUT_MS
        );
        const rawText = await emailRes.text();
        if (!emailRes.ok || isErrorPayload(rawText)) {
          console.error(
            `Plan Visit FormSubmit failed (${emailRes.status}):`,
            rawText.slice(0, 300)
          );
          return NextResponse.json(
            {
              success: false,
              saved: false,
              error: "Could not submit your visit registration. Please try again.",
            },
            { status: 502 }
          );
        }
      } catch (err: unknown) {
        const isTimeout = err instanceof Error && err.name === "AbortError";
        console.error("Plan Visit FormSubmit error:", err);
        return NextResponse.json(
          {
            success: false,
            saved: false,
            error: isTimeout
              ? "The registration request timed out. Please try again."
              : "Network error while submitting your visit registration. Please try again.",
          },
          { status: isTimeout ? 504 : 502 }
        );
      }

      if (submissionId) {
        recentVisitSubmissions.set(submissionId, Date.now());
      }
    }

    return NextResponse.json({
      success: true,
      saved: true,
      duplicate: false,
      submissionId,
      notificationWarning,
      message: "Successfully submitted visit plan.",
    });
  } catch (error) {
    console.error("Plan Visit API Error:", error);
    return NextResponse.json(
      { success: false, saved: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
