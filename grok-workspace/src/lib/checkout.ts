/** Checkout Cakto da edição especial. */
export const CHECKOUT_URL = "https://pay.cakto.com.br/3945rnx_1407563";
export const GUIDE_PRICE = "R$ 8,90";
export const SERVICE_FEE = "R$ 0,99";
export const CHECKOUT_TOTAL = "R$ 9,89";

const attributionKeys = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck",
] as const;

export function getCheckoutUrl(search: string): string {
  const checkout = new URL(CHECKOUT_URL);
  const incoming = new URLSearchParams(search);
  for (const key of attributionKeys) {
    const rawValue = incoming.get(key);
    if (!rawValue || rawValue.length > 240 || /[\u0000-\u001f\u007f@<>]/u.test(rawValue)) continue;
    const value = rawValue.trim();
    if (!value) continue;
    // Do not forward phone-like values accidentally placed in a campaign parameter.
    if (/^\+?[\d(). -]+$/u.test(value) && value.replace(/\D/g, "").length >= 10) continue;
    checkout.searchParams.set(key, value);
  }
  const clickId = incoming.get("fbclid");
  if (clickId && /^[A-Za-z0-9_-]{1,512}$/u.test(clickId) && !/^\d+$/u.test(clickId)) {
    checkout.searchParams.set("fbclid", clickId);
  }
  return checkout.href;
}
