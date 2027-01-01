export type RegistrationErrorCode =
  | "INVALID_JSON"
  | "VALIDATION_ERROR"
  | "BACKEND_NOT_CONFIGURED"
  | "UPSTREAM_HTTP_ERROR"
  | "UPSTREAM_APP_ERROR"
  | "UPSTREAM_TIMEOUT"
  | "UPSTREAM_NETWORK_ERROR"
  | "INTERNAL_ERROR";

export interface RegistrationLogEntry {
  route: "/api/plan-visit" | "/api/rsvp";
  outcome: "success" | "duplicate" | "warning" | "failure";
  httpStatus: number;
  errorCode?: RegistrationErrorCode;
  backend?: string;
  submissionId?: string;
  language?: string;
  durationMs?: number;
  upstreamStatus?: number;
  detail?: string;
}

/**
 * Emits single-line structured JSON logs (no PII) for Vercel Function Logs.
 */
export function logRegistrationEvent(entry: RegistrationLogEntry): void {
  const payload = {
    timestamp: new Date().toISOString(),
    service: "vaarthai-website",
    ...entry,
  };
  const line = JSON.stringify(payload);
  if (entry.outcome === "failure") {
    console.error(line);
  } else if (entry.outcome === "warning") {
    console.warn(line);
  } else {
    console.info(line);
  }
}

/**
 * Optional non-blocking failure alerting via ALERT_WEBHOOK_URL
 * (compatible with Slack, Discord, Teams, or a Google Apps Script alert webhook).
 * Never transmits personal visitor data.
 */
export async function notifyRegistrationFailure(
  entry: RegistrationLogEntry
): Promise<void> {
  const alertUrl = process.env.ALERT_WEBHOOK_URL?.trim();
  if (!alertUrl) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const summary = `[Vaarthai Website Alert] ${entry.route} failed (${entry.errorCode || "UNKNOWN"}, HTTP ${entry.httpStatus})${entry.detail ? `: ${entry.detail}` : ""}`;
    await fetch(alertUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        text: summary,
        content: summary,
        alert: {
          timestamp: new Date().toISOString(),
          route: entry.route,
          errorCode: entry.errorCode,
          httpStatus: entry.httpStatus,
          backend: entry.backend,
          submissionId: entry.submissionId,
          upstreamStatus: entry.upstreamStatus,
          detail: entry.detail,
        },
      }),
    });
  } catch {
    // Alerting must never disrupt or delay the user-facing response
  } finally {
    clearTimeout(timer);
  }
}
