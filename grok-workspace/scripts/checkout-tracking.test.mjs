import assert from "node:assert/strict";
import test from "node:test";
import { CHECKOUT_URL, getCheckoutUrl, getClientCheckoutUrl } from "../src/lib/checkout.ts";
import {
  persistAttribution,
  readStoredAttribution,
  resolveClientAttribution,
} from "../src/lib/attribution.ts";

test("untagged visits keep the original Cakto checkout", () => {
  assert.equal(getCheckoutUrl(""), CHECKOUT_URL);
});

test("forwards the relevant ad and Cakto tags without changing their case", () => {
  const query = new URLSearchParams({
    utm_source: "meta", utm_medium: "paid_social", utm_campaign: "Mente Lógica",
    utm_content: "v03_guia", utm_term: "br", src: "campanha", sck: "criativo",
    fbclid: "UnitTest_OpaqueClickId",
  });
  const checkout = new URL(getCheckoutUrl(query.toString()));
  assert.equal(checkout.origin, "https://pay.cakto.com.br");
  assert.deepEqual(Object.fromEntries(checkout.searchParams), Object.fromEntries(query));
});

test("preserves legitimate Meta numeric campaign IDs in UTM parameters", () => {
  const checkout = new URL(getCheckoutUrl(
    "?utm_source=meta&utm_campaign=120212345678901234&utm_content=120298765432109876&utm_term=120211112222333344"
  ));
  assert.deepEqual(Object.fromEntries(checkout.searchParams), {
    utm_source: "meta",
    utm_campaign: "120212345678901234",
    utm_content: "120298765432109876",
    utm_term: "120211112222333344",
  });
});

test("does not forward unknown fields or obvious personal identifiers", () => {
  const checkout = new URL(getCheckoutUrl(
    "?email=teste%40example.com&redirect=https://example.com&name=teste" +
    "&utm_source=lead%40example.com&utm_term=%2B55%2081%2012345-9999&utm_medium=%20" +
    "&utm_content=%0Atest&fbclid=12345678900&utm_campaign=preservar"
  ));
  assert.deepEqual(Object.fromEntries(checkout.searchParams), { utm_campaign: "preservar" });
});

test("still drops bare phone-length numbers accidentally placed in a campaign field", () => {
  const checkout = new URL(getCheckoutUrl("?utm_term=12345678900&utm_campaign=120212345678901234"));
  assert.deepEqual(Object.fromEntries(checkout.searchParams), {
    utm_campaign: "120212345678901234",
  });
});

test("keeps the first campaign value and rejects oversized or invalid parameters", () => {
  const search = "?utm_source=first&utm_source=second&fbclid=invalid%20value&sck=" + "x".repeat(241);
  const checkout = new URL(getCheckoutUrl(search));
  assert.deepEqual(Object.fromEntries(checkout.searchParams), { utm_source: "first" });
});

test("blocked sessionStorage access cannot crash attribution helpers", () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    get() {
      throw new DOMException("The operation is insecure.", "SecurityError");
    },
  });
  try {
    assert.deepEqual(readStoredAttribution(), {});
    persistAttribution({ utm_source: "meta" });
    assert.deepEqual(resolveClientAttribution("?utm_source=meta&utm_campaign=120212345678901234"), {
      utm_source: "meta",
      utm_campaign: "120212345678901234",
    });
    const checkout = new URL(getClientCheckoutUrl("?utm_campaign=120212345678901234"));
    assert.equal(checkout.searchParams.get("utm_campaign"), "120212345678901234");
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "sessionStorage", descriptor);
    else delete globalThis.sessionStorage;
  }
});

test("a new campaign URL replaces stale stored attribution instead of mixing fields", () => {
  const memory = new Map();
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => memory.set(key, String(value)),
    },
  });
  try {
    persistAttribution({
      utm_source: "old",
      utm_campaign: "120211111111111111",
      utm_content: "stale_creative",
      fbclid: "IwAR_stale",
    });
    const resolved = resolveClientAttribution("?utm_source=meta&utm_campaign=120200000000000001");
    assert.deepEqual(resolved, { utm_source: "meta", utm_campaign: "120200000000000001" });
    assert.deepEqual(readStoredAttribution(), resolved);
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "sessionStorage", descriptor);
    else delete globalThis.sessionStorage;
  }
});
