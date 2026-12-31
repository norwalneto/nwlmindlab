/** Campaign keys forwarded to Cakto. Unknown fields never leave the landing page. */
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "src",
  "sck",
] as const;

export const ATTRIBUTION_STORAGE_KEY = "nwl_mindlab_attribution";

const PHONE_FORMATTING = /[+().\s-]/u;

function hasUnsafeCharacters(value: string): boolean {
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (code <= 31 || code === 127 || char === "@" || char === "<" || char === ">") return true;
  }
  return false;
}

export function isPhoneLikeValue(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10) return false;
  // Formatted numbers such as "+55 81 12345-9999" are treated as phone PII.
  if (PHONE_FORMATTING.test(value) && /^\+?[\d().\s-]+$/u.test(value)) return true;
  // Bare 10–13 digit strings match national/international phones.
  // Meta Ads IDs are typically 15–18 digits; TikTok campaign/adgroup/ad IDs are typically 15–19 digits.
  return /^\d+$/u.test(value) && digits.length <= 13;
}

export function sanitizeAttributionValue(rawValue: string | null): string | null {
  if (!rawValue || rawValue.length > 240 || hasUnsafeCharacters(rawValue)) return null;
  const value = rawValue.trim();
  if (!value || isPhoneLikeValue(value)) return null;
  return value;
}

export function sanitizeFbclid(rawValue: string | null): string | null {
  if (!rawValue || !/^[A-Za-z0-9_-]{1,512}$/u.test(rawValue) || /^\d+$/u.test(rawValue)) {
    return null;
  }
  return rawValue;
}

export function sanitizeTtclid(rawValue: string | null): string | null {
  // Click IDs skip the anti-phone filter so opaque TikTok values stay intact.
  if (!rawValue || rawValue.length > 512 || hasUnsafeCharacters(rawValue)) return null;
  const value = rawValue.trim();
  if (!value || !/^[A-Za-z0-9._~-]+$/u.test(value)) return null;
  return value;
}

export function readAttributionParams(search: string): Record<string, string> {
  const incoming = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const attribution: Record<string, string> = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = sanitizeAttributionValue(incoming.get(key));
    if (value) attribution[key] = value;
  }
  const clickId = sanitizeFbclid(incoming.get("fbclid"));
  if (clickId) attribution.fbclid = clickId;
  const tiktokClickId = sanitizeTtclid(incoming.get("ttclid"));
  if (tiktokClickId) attribution.ttclid = tiktokClickId;
  return attribution;
}

export function mergeAttribution(
  primary: Record<string, string>,
  fallback: Record<string, string> = {},
): Record<string, string> {
  return { ...fallback, ...primary };
}

/** True when the current URL carries a fresh campaign or click id. */
export function hasIncomingAttribution(attribution: Record<string, string>): boolean {
  return Object.keys(attribution).length > 0;
}

export function attributionSearch(attribution: Record<string, string>): string {
  const params = new URLSearchParams();
  for (const key of ATTRIBUTION_KEYS) {
    if (attribution[key]) params.set(key, attribution[key]);
  }
  if (attribution.fbclid) params.set("fbclid", attribution.fbclid);
  if (attribution.ttclid) params.set("ttclid", attribution.ttclid);
  const query = params.toString();
  return query ? `?${query}` : "";
}

export function appendAttribution(base: string, search: string): string {
  const checkout = new URL(base);
  const attribution = readAttributionParams(search);
  for (const [key, value] of Object.entries(attribution)) {
    checkout.searchParams.set(key, value);
  }
  return checkout.href;
}

export function readStoredAttribution(): Record<string, string> {
  try {
    // Accessing sessionStorage itself can throw SecurityError in restricted in-app browsers.
    if (typeof sessionStorage === "undefined") return {};
    const parsed = JSON.parse(sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY) ?? "{}") as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const stored: Record<string, string> = {};
    for (const [key, rawValue] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof rawValue !== "string") continue;
      if (key === "fbclid") {
        const clickId = sanitizeFbclid(rawValue);
        if (clickId) stored.fbclid = clickId;
        continue;
      }
      if (key === "ttclid") {
        const clickId = sanitizeTtclid(rawValue);
        if (clickId) stored.ttclid = clickId;
        continue;
      }
      if (!(ATTRIBUTION_KEYS as readonly string[]).includes(key)) continue;
      const value = sanitizeAttributionValue(rawValue);
      if (value) stored[key] = value;
    }
    return stored;
  } catch {
    return {};
  }
}

export function persistAttribution(attribution: Record<string, string>): void {
  try {
    // Accessing sessionStorage itself can throw SecurityError in restricted in-app browsers.
    if (typeof sessionStorage === "undefined") return;
    sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Private mode or blocked storage must never interrupt checkout.
  }
}

export function resolveClientAttribution(search: string): Record<string, string> {
  const incoming = readAttributionParams(search);
  // A new campaign in the URL replaces the previous visit instead of mixing stale fields.
  if (hasIncomingAttribution(incoming)) {
    persistAttribution(incoming);
    return incoming;
  }
  return readStoredAttribution();
}
