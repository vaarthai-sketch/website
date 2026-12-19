"use client";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-TW4CKKD3NY";

export type AnalyticsLanguage = "ta" | "en";

export type PrimaryConversionEvent =
  | "christmas_rsvp_success"
  | "watchnight_rsvp_success"
  | "plan_visit_success";

export type SecondaryEngagementEvent =
  | "get_directions_click"
  | "whatsapp_share_click"
  | "facebook_share_click"
  | "calendar_add_click"
  | "phone_contact_click";

type AnalyticsParamValue = string | number | boolean;
export type AnalyticsEventParams = Record<string, AnalyticsParamValue | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Pastoral care / prayer routes excluded from advertising & analytics tracking
const EXCLUDED_ANALYTICS_PREFIXES = ["/prayer", "/en/prayer"];

// Keys that must NEVER be transmitted to analytics or advertising platforms
const BLOCKED_PII_KEYS = new Set([
  "name",
  "full_name",
  "fullname",
  "first_name",
  "last_name",
  "email",
  "email_address",
  "phone",
  "phone_number",
  "mobile",
  "tel",
  "telephone",
  "address",
  "street",
  "message",
  "prayer",
  "prayer_text",
  "prayertext",
  "special_needs",
  "specialneeds",
  "kids_ages",
  "kidsages",
  "subject",
  "comment",
  "notes",
  "user_data",
  "rsvp_code",
  "rsvpcode",
]);

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_PATTERN = /(?:\+?\d[\s().-]*){7,}/;

// In-memory deduplication sets (reset on full reload; backed by sessionStorage for conversions)
const firedConversionsInMemory = new Set<string>();
let lastTrackedPagePath: string | null = null;

export function sanitizePagePath(rawPath: string): string {
  const withoutQuery = (rawPath || "/").split("?")[0].split("#")[0].trim();
  if (!withoutQuery) return "/";
  const normalized = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  if (normalized.length > 1 && normalized.endsWith("/")) {
    return normalized.slice(0, -1);
  }
  return normalized;
}

export function getLanguageFromPath(pathname: string): AnalyticsLanguage {
  const clean = sanitizePagePath(pathname);
  return clean === "/en" || clean.startsWith("/en/") ? "en" : "ta";
}

export function isExcludedAnalyticsRoute(pathname: string): boolean {
  const clean = sanitizePagePath(pathname);
  return EXCLUDED_ANALYTICS_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(`${prefix}/`)
  );
}

export function isDebugModeEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return true;
    }
    const params = new URLSearchParams(window.location.search);
    return params.get("ga_debug") === "1";
  } catch {
    return false;
  }
}

export function sanitizeEventParams(
  params: AnalyticsEventParams
): Record<string, AnalyticsParamValue> {
  const sanitized: Record<string, AnalyticsParamValue> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const lowerKey = key.toLowerCase();
    if (BLOCKED_PII_KEYS.has(lowerKey)) continue;

    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) continue;
      // Defense-in-depth: block strings containing email addresses or phone numbers
      if (EMAIL_PATTERN.test(trimmed) || PHONE_PATTERN.test(trimmed)) {
        continue;
      }
      sanitized[key] = trimmed.slice(0, 100);
    } else if (typeof value === "number" && Number.isFinite(value)) {
      sanitized[key] = value;
    } else if (typeof value === "boolean") {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

function ensureGtag(): (...args: unknown[]) => void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

function dispatchGtagEvent(
  eventName: string,
  params: Record<string, AnalyticsParamValue>
): boolean {
  if (typeof window === "undefined") return false;

  const finalParams: Record<string, AnalyticsParamValue> = {
    ...params,
    send_to: GA_MEASUREMENT_ID,
    allow_ad_personalization_signals: false,
  };

  if (isDebugModeEnabled()) {
    finalParams.debug_mode = true;
  }

  const gtag = ensureGtag();
  gtag("event", eventName, finalParams);
  return true;
}

/**
 * Fires exactly one GA4 page_view per genuine route navigation.
 * Strips query parameters and hashes so personal data in URLs can never leak.
 * Skips sensitive pastoral/prayer routes completely.
 */
export function trackPageView(pathname: string): boolean {
  if (typeof window === "undefined") return false;

  const cleanPath = sanitizePagePath(pathname);
  if (isExcludedAnalyticsRoute(cleanPath)) {
    lastTrackedPagePath = cleanPath;
    return false;
  }

  if (lastTrackedPagePath === cleanPath) {
    return false;
  }
  lastTrackedPagePath = cleanPath;

  const language = getLanguageFromPath(cleanPath);
  const cleanLocation = `${window.location.origin}${cleanPath}`;
  const rawTitle = typeof document !== "undefined" ? document.title : "";
  const safeTitle =
    EMAIL_PATTERN.test(rawTitle) || PHONE_PATTERN.test(rawTitle)
      ? "Vaarthai Evangelical Church"
      : rawTitle.slice(0, 120);

  return dispatchGtagEvent("page_view", {
    page_path: cleanPath,
    page_location: cleanLocation,
    page_title: safeTitle,
    language,
  });
}

/**
 * Fires a primary GA4 conversion event ONLY after authoritative backend persistence.
 * Deduplicated in-memory and in sessionStorage using submissionId so refreshes,
 * re-renders, retries, or navigation can never double-count a registration.
 * Does NOT fire direct Google Ads conversion tags (GA4 Key Events are imported into Google Ads).
 */
export function trackPrimaryConversion(
  eventName: PrimaryConversionEvent,
  params: AnalyticsEventParams,
  dedupKey: string
): boolean {
  if (typeof window === "undefined") return false;

  const currentPath = sanitizePagePath(window.location.pathname);
  if (isExcludedAnalyticsRoute(currentPath)) {
    return false;
  }

  const normalizedKey = `${eventName}:${dedupKey.trim()}`;
  if (!dedupKey.trim()) return false;

  if (firedConversionsInMemory.has(normalizedKey)) {
    return false;
  }

  const storageKey = `vec_ga4_conv_${normalizedKey}`;
  try {
    if (window.sessionStorage.getItem(storageKey) === "1") {
      firedConversionsInMemory.add(normalizedKey);
      return false;
    }
  } catch {
    // sessionStorage unavailable (e.g. private mode restrictions); rely on in-memory set
  }

  const sanitized = sanitizeEventParams({
    ...params,
    language: params.language || getLanguageFromPath(currentPath),
    page_path: currentPath,
  });

  const sent = dispatchGtagEvent(eventName, sanitized);
  if (sent) {
    firedConversionsInMemory.add(normalizedKey);
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Ignore storage write errors
    }
  }
  return sent;
}

/**
 * Fires a secondary engagement GA4 event with strictly non-PII parameters.
 * Suppressed on excluded pastoral/prayer routes.
 */
export function trackSecondaryEvent(
  eventName: SecondaryEngagementEvent,
  params: AnalyticsEventParams = {}
): boolean {
  if (typeof window === "undefined") return false;

  const currentPath = sanitizePagePath(window.location.pathname);
  if (isExcludedAnalyticsRoute(currentPath)) {
    return false;
  }

  const sanitized = sanitizeEventParams({
    ...params,
    language: params.language || getLanguageFromPath(currentPath),
    page_path: currentPath,
  });

  return dispatchGtagEvent(eventName, sanitized);
}

/**
 * Helper to map an eventId to its corresponding primary RSVP conversion event.
 */
export function getRsvpConversionEvent(
  eventId: string
): PrimaryConversionEvent | null {
  if (eventId === "christmas-service-2026") {
    return "christmas_rsvp_success";
  }
  if (eventId === "new-year-watchnight-service-2026") {
    return "watchnight_rsvp_success";
  }
  return null;
}

/**
 * Helper to generate a stable client submission ID for backend idempotency
 * and conversion deduplication across retries.
 */
export function generateSubmissionId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now()}-${rand}`;
}
