import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const boot = readFileSync(new URL("../public/mindlab-boot.js", import.meta.url), "utf8");

function make({ hostname, pathname, search = "", stored = null }) {
  const storage = new Map();
  if (stored) storage.set("nwl_mindlab_attribution", JSON.stringify(stored));
  const calls = [];
  const listeners = {};
  const anchors = [];
  const document = {
    readyState: "complete",
    addEventListener(type, handler) {
      listeners[type] = handler;
    },
    querySelectorAll(selector) {
      if (selector.includes("pay.cakto.com.br")) return anchors.filter((a) => a.href.includes("pay.cakto.com.br"));
      return anchors.filter((a) => ["/", "/pt-br", "/pt-br/"].includes(a.getAttribute("href")) || a.className === "language-link");
    },
    createElement() {
      return { async: false, src: "" };
    },
    getElementsByTagName() {
      return [{ parentNode: { insertBefore() {} } }];
    },
  };
  const window = {
    fbq: (...args) => calls.push(args),
  };
  const location = { hostname, pathname, search, href: `https://${hostname}${pathname}${search}` };
  const context = vm.createContext({
    window,
    location,
    document,
    URL,
    URLSearchParams,
    sessionStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, String(value)),
    },
    Element: class {},
  });
  vm.runInContext(boot, context);
  return { calls, window, storage, anchors, listeners };
}

test("production English and Portuguese landings init the pixel once with value and currency", () => {
  const english = make({ hostname: "nwlmindlab.nwltecnologia.site", pathname: "/" });
  assert.deepEqual(english.calls.map((call) => call.slice(0, 3)), [
    ["init", "1159090566977884"],
    ["trackSingle", "1159090566977884", "PageView"],
    ["trackSingle", "1159090566977884", "ViewContent"],
  ]);
  assert.equal(english.calls[2][3].currency, "USD");
  assert.equal(english.calls[2][3].value, 9.99);

  const portuguese = make({ hostname: "nwlmindlab.nwltecnologia.site", pathname: "/pt-br" });
  assert.equal(portuguese.calls[2][3].currency, "BRL");
  assert.equal(portuguese.calls[2][3].value, 8.9);
});

test("upsell pages receive the same production pixel", () => {
  const volume2 = make({ hostname: "nwlmindlab.nwltecnologia.site", pathname: "/mindlab-en/upsell-2.html" });
  const volume3 = make({ hostname: "nwlmindlab.nwltecnologia.site", pathname: "/mindlab-en/upsell-3.html" });
  assert.equal(volume2.calls[0][1], "1159090566977884");
  assert.equal(volume2.calls[2][3].currency, "USD");
  assert.equal(volume2.calls[2][3].value, 12);
  assert.equal(volume3.calls[2][3].value, 15);
});

test("pixel stays off outside the production hostname", () => {
  const page = make({ hostname: "localhost", pathname: "/" });
  assert.equal(page.calls.length, 0);
});

test("stores UTMs and restores Meta numeric IDs onto checkout links", () => {
  const page = make({
    hostname: "nwlmindlab.nwltecnologia.site",
    pathname: "/",
    search: "?utm_source=meta&utm_campaign=120212345678901234&fbclid=IwAR_test",
  });
  const stored = JSON.parse(page.storage.get("nwl_mindlab_attribution"));
  assert.equal(stored.utm_campaign, "120212345678901234");
  const checkout = page.window.NWL_BOOT.checkoutUrl("https://pay.cakto.com.br/mjz5czx_1562856");
  const url = new URL(checkout);
  assert.equal(url.searchParams.get("utm_campaign"), "120212345678901234");
  assert.equal(url.searchParams.get("fbclid"), "IwAR_test");
});

test("restores attribution from sessionStorage when the next URL has no query", () => {
  const page = make({
    hostname: "localhost",
    pathname: "/pt-br",
    search: "",
    stored: { utm_source: "meta", utm_campaign: "120212345678901234", fbclid: "IwAR_saved" },
  });
  const checkout = new URL(page.window.NWL_BOOT.checkoutUrl("https://pay.cakto.com.br/3945rnx_1407563"));
  assert.equal(checkout.searchParams.get("utm_campaign"), "120212345678901234");
  assert.equal(checkout.searchParams.get("fbclid"), "IwAR_saved");
});

test("replaces stored attribution when a new campaign arrives in the URL", () => {
  const page = make({
    hostname: "localhost",
    pathname: "/",
    search: "?utm_source=meta&utm_campaign=120200000000000001",
    stored: {
      utm_source: "old",
      utm_campaign: "120211111111111111",
      utm_content: "stale_creative",
      fbclid: "IwAR_stale",
    },
  });
  const stored = JSON.parse(page.storage.get("nwl_mindlab_attribution"));
  assert.deepEqual(stored, { utm_source: "meta", utm_campaign: "120200000000000001" });
  const checkout = new URL(page.window.NWL_BOOT.checkoutUrl("https://pay.cakto.com.br/mjz5czx_1562856"));
  assert.equal(checkout.searchParams.get("utm_campaign"), "120200000000000001");
  assert.equal(checkout.searchParams.get("utm_content"), null);
  assert.equal(checkout.searchParams.get("fbclid"), null);
});
