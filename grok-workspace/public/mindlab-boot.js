"use strict";
// Shared landing boot: persist UTMs/fbclid immediately and start the Meta Pixel in <head>.
(() => {
  const PIXEL_ID = "1159090566977884";
  const HOSTNAME = "nwlmindlab.nwltecnologia.site";
  const STORAGE_KEY = "nwl_mindlab_attribution";
  const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck"];
  // Single EN price source of truth. config.js copies these values after boot.
  const EN_PRICES = {
    starter: 9.99,
    collection: 28.99,
    complete: 36.99,
    volume2: 12,
    volume3: 15,
    toolkit: 5,
    sprint: 7,
  };

  function isPhoneLikeValue(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length < 10) return false;
    if (/[+().\s-]/.test(value) && /^\+?[\d().\s-]+$/.test(value)) return true;
    return /^\d+$/.test(value) && digits.length <= 13;
  }

  function sanitizeValue(rawValue) {
    if (!rawValue || rawValue.length > 240 || /[@<>]/.test(rawValue)) return null;
    for (let i = 0; i < rawValue.length; i++) {
      const code = rawValue.charCodeAt(i);
      if (code <= 31 || code === 127) return null;
    }
    const value = rawValue.trim();
    if (!value || isPhoneLikeValue(value)) return null;
    return value;
  }

  function sanitizeFbclid(rawValue) {
    if (!rawValue || !/^[A-Za-z0-9_-]{1,512}$/.test(rawValue) || /^\d+$/.test(rawValue)) return null;
    return rawValue;
  }

  function readSearch(search) {
    const incoming = new URLSearchParams(search.charAt(0) === "?" ? search.slice(1) : search);
    const attribution = {};
    for (const key of KEYS) {
      const value = sanitizeValue(incoming.get(key));
      if (value) attribution[key] = value;
    }
    const clickId = sanitizeFbclid(incoming.get("fbclid"));
    if (clickId) attribution.fbclid = clickId;
    return attribution;
  }

  function readStored() {
    try {
      const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const stored = {};
      for (const key of KEYS) {
        const value = sanitizeValue(typeof parsed[key] === "string" ? parsed[key] : null);
        if (value) stored[key] = value;
      }
      const clickId = sanitizeFbclid(typeof parsed.fbclid === "string" ? parsed.fbclid : null);
      if (clickId) stored.fbclid = clickId;
      return stored;
    } catch {
      return {};
    }
  }

  function persist(attribution) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
    } catch {
      /* Storage can be blocked; checkout must still work. */
    }
  }

  function resolveAttribution(search) {
    const incoming = readSearch(search || "");
    // A new campaign in the URL replaces the previous visit instead of mixing stale fields.
    if (Object.keys(incoming).length > 0) {
      persist(incoming);
      return incoming;
    }
    return readStored();
  }

  function attributionSearch(attribution) {
    const params = new URLSearchParams();
    for (const key of KEYS) {
      if (attribution[key]) params.set(key, attribution[key]);
    }
    if (attribution.fbclid) params.set("fbclid", attribution.fbclid);
    const query = params.toString();
    return query ? "?" + query : "";
  }

  function checkoutUrl(base, search) {
    let url;
    try {
      url = new URL(base, location.href);
    } catch {
      return null;
    }
    if (url.origin !== "https://pay.cakto.com.br" || url.username || url.password) return null;
    const attribution = resolveAttribution(search == null ? location.search : search);
    for (const key of KEYS) {
      if (attribution[key]) url.searchParams.set(key, attribution[key]);
    }
    if (attribution.fbclid) url.searchParams.set("fbclid", attribution.fbclid);
    return url.href;
  }

  function localePath(pathname) {
    const path = pathname.replace(/\/+$/, "") || "/";
    return path;
  }

  function applyLinks() {
    const query = attributionSearch(resolveAttribution(location.search));
    document.querySelectorAll('a[href*="pay.cakto.com.br"]').forEach((anchor) => {
      const next = checkoutUrl(anchor.href, location.search);
      if (next) anchor.href = next;
    });
    document.querySelectorAll("a.language-link, a[href='/pt-br'], a[href='/pt-br/'], a[lang='en']").forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      if (href === "/pt-br" || href === "/pt-br/" || href.indexOf("/pt-br?") === 0) {
        anchor.setAttribute("href", "/pt-br" + query);
      } else if (anchor.getAttribute("lang") === "en" && (href === "/" || href.indexOf("/?") === 0)) {
        anchor.setAttribute("href", "/" + query);
      }
    });
  }

  function pageContext() {
    const path = localePath(location.pathname);
    if (path === "/" || path === "") {
      return {
        content_name: "The Logic Puzzle Workbook",
        value: EN_PRICES.starter,
        currency: "USD",
      };
    }
    if (path === "/pt-br") {
      return { content_name: "Mente Lógica", value: 8.9, currency: "BRL" };
    }
    if (path === "/mindlab-en/upsell-2.html") {
      return { content_name: "The Logic Puzzle Workbook Volume 2", value: EN_PRICES.volume2, currency: "USD" };
    }
    if (path === "/mindlab-en/upsell-3.html") {
      return { content_name: "The Logic Puzzle Workbook Volume 3", value: EN_PRICES.volume3, currency: "USD" };
    }
    return null;
  }

  function installPixel() {
    if (location.hostname !== HOSTNAME) return;
    const context = pageContext();
    if (!context || window.__nwlPixelInitialized) return;
    window.__nwlPixelInitialized = true;
    try {
      if (typeof window.fbq !== "function") {
        const n = (window.fbq = function () {
          if (n.callMethod) n.callMethod.apply(n, arguments);
          else n.queue.push(arguments);
        });
        if (!window._fbq) window._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = "2.0";
        n.queue = [];
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://connect.facebook.net/en_US/fbevents.js";
        const first = document.getElementsByTagName("script")[0];
        first.parentNode.insertBefore(script, first);
      }
      window.fbq("init", PIXEL_ID);
      window.fbq("trackSingle", PIXEL_ID, "PageView");
      window.fbq("trackSingle", PIXEL_ID, "ViewContent", context);
    } catch {
      /* Analytics must never block the landing page. */
    }
  }

  function onClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    if (href.indexOf("https://pay.cakto.com.br/") === 0) {
      const next = checkoutUrl(anchor.href, location.search);
      if (next) anchor.href = next;
      return;
    }
    if (href === "/pt-br" || href.indexOf("/pt-br?") === 0 || href === "/pt-br/") {
      anchor.setAttribute("href", "/pt-br" + attributionSearch(resolveAttribution(location.search)));
    }
  }

  resolveAttribution(location.search);
  installPixel();
  document.addEventListener("click", onClick, true);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyLinks);
  } else {
    applyLinks();
  }

  window.NWL_BOOT = Object.freeze({
    PIXEL_ID,
    EN_PRICES,
    resolveAttribution,
    attributionSearch,
    checkoutUrl,
    applyLinks,
  });
})();
