import {
  appendAttribution,
  attributionSearch,
  resolveClientAttribution,
} from "./attribution.ts";

/** Checkout Cakto da edição especial. */
export const CHECKOUT_URL = "https://pay.cakto.com.br/3945rnx_1407563";
export const GUIDE_PRICE = "R$ 8,90";
export const SERVICE_FEE = "R$ 0,99";
export const CHECKOUT_TOTAL = "R$ 9,89";
/** Product price configured on the Cakto offer, used in Meta and TikTok Pixel value fields. */
export const GUIDE_PRICE_VALUE = 8.9;
export const GUIDE_CURRENCY = "BRL";
export const GUIDE_CONTENT_NAME = "Mente Lógica";

export function getCheckoutUrl(search: string): string {
  return appendAttribution(CHECKOUT_URL, search);
}

export function getClientCheckoutUrl(search: string): string {
  return appendAttribution(CHECKOUT_URL, attributionSearch(resolveClientAttribution(search)));
}

export function getClientAttributionSearch(search: string): string {
  return attributionSearch(resolveClientAttribution(search));
}
