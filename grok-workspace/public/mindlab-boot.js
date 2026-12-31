"use strict";
// Shared landing boot: persist UTMs/fbclid/ttclid immediately and start Meta + TikTok Pixels in <head>.
(() => {
  const PIXEL_ID = "1159090566977884";
  const TIKTOK_PIXEL_CODE = "DCR7LBBC77U9NOF4NUNG";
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
    // Bare 10–13 digit strings match phones. Meta/TikTok campaign IDs are longer (typically 15–19 digits).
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

  function sanitizeTtclid(rawValue) {
    // Click IDs skip the anti-phone filter so opaque TikTok values stay intact.
    if (!rawValue || rawValue.length > 512 || /[@<>]/.test(rawValue)) return null;
    for (let i = 0; i < rawValue.length; i++) {
      const code = rawValue.charCodeAt(i);
      if (code <= 31 || code === 127) return null;
    }
    const value = rawValue.trim();
    if (!value || !/^[A-Za-z0-9._~-]+$/.test(value)) return null;
    return value;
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
    const tiktokClickId = sanitizeTtclid(incoming.get("ttclid"));
    if (tiktokClickId) attribution.ttclid = tiktokClickId;
    return attribution;
  }

  function readStored() {
    try {
      // Accessing sessionStorage itself can throw SecurityError in restricted in-app browsers.
      if (typeof sessionStorage === "undefined") return {};
      const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const stored = {};
      for (const key of KEYS) {
        const value = sanitizeValue(typeof parsed[key] === "string" ? parsed[key] : null);
        if (value) stored[key] = value;
      }
      const clickId = sanitizeFbclid(typeof parsed.fbclid === "string" ? parsed.fbclid : null);
      if (clickId) stored.fbclid = clickId;
      const tiktokClickId = sanitizeTtclid(typeof parsed.ttclid === "string" ? parsed.ttclid : null);
      if (tiktokClickId) stored.ttclid = tiktokClickId;
      return stored;
    } catch {
      return {};
    }
  }

  function persist(attribution) {
    try {
      // Accessing sessionStorage itself can throw SecurityError in restricted in-app browsers.
      if (typeof sessionStorage === "undefined") return;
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
    if (attribution.ttclid) params.set("ttclid", attribution.ttclid);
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
    if (attribution.ttclid) url.searchParams.set("ttclid", attribution.ttclid);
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
        content_id: "logic-puzzle-workbook-starter",
        content_name: "The Logic Puzzle Workbook",
        content_type: "product",
        value: EN_PRICES.starter,
        currency: "USD",
      };
    }
    if (path === "/pt-br") {
      return {
        content_id: "mente-logica",
        content_name: "Mente Lógica",
        content_type: "product",
        value: 8.9,
        currency: "BRL",
      };
    }
    if (path === "/mindlab-en/upsell-2.html") {
      return {
        content_id: "logic-puzzle-workbook-volume-2",
        content_name: "The Logic Puzzle Workbook Volume 2",
        content_type: "product",
        value: EN_PRICES.volume2,
        currency: "USD",
      };
    }
    if (path === "/mindlab-en/upsell-3.html") {
      return {
        content_id: "logic-puzzle-workbook-volume-3",
        content_name: "The Logic Puzzle Workbook Volume 3",
        content_type: "product",
        value: EN_PRICES.volume3,
        currency: "USD",
      };
    }
    return null;
  }

  function metaViewContent(context) {
    return {
      content_name: context.content_name,
      value: context.value,
      currency: context.currency,
    };
  }

  function tiktokPayload(context, extra) {
    const payload = {
      content_id: context.content_id,
      content_name: context.content_name,
      content_type: context.content_type || "product",
      value: context.value,
      currency: context.currency,
    };
    if (extra) {
      for (const key of Object.keys(extra)) payload[key] = extra[key];
    }
    return payload;
  }

  function installMetaPixel(context) {
    if (window.__nwlPixelInitialized) return;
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
      window.fbq("trackSingle", PIXEL_ID, "ViewContent", metaViewContent(context));
    } catch {
      /* Analytics must never block the landing page. */
    }
  }

  function installTikTokPixel(context) {
    if (window.__nwlTikTokPixelInitialized) return;
    window.__nwlTikTokPixelInitialized = true;
    try {
      if (!window.ttq || typeof window.ttq.load !== "function") {
        window.TiktokAnalyticsObject = "ttq";
        const ttq = (window.ttq = window.ttq || []);
        ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
        ttq.setAndDefer = function (target, method) {
          target[method] = function () {
            target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
          };
        };
        for (let i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.instance = function (id) {
          const instance = ttq._i[id] || [];
          for (let n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(instance, ttq.methods[n]);
          return instance;
        };
        ttq.load = function (id, options) {
          const src = "https://analytics.tiktok.com/i18n/pixel/events.js";
          ttq._i = ttq._i || {};
          ttq._i[id] = [];
          ttq._i[id]._u = src;
          ttq._t = ttq._t || {};
          ttq._t[id] = +new Date();
          ttq._o = ttq._o || {};
          ttq._o[id] = options || {};
          const script = document.createElement("script");
          script.type = "text/javascript";
          script.async = true;
          script.src = src + "?sdkid=" + id + "&lib=ttq";
          const first = document.getElementsByTagName("script")[0];
          first.parentNode.insertBefore(script, first);
        };
      }
      window.ttq.load(TIKTOK_PIXEL_CODE);
      window.ttq.page();
      window.ttq.track("ViewContent", tiktokPayload(context));
    } catch {
      /* Analytics must never block the landing page. */
    }
  }

  function installPixel() {
    if (location.hostname !== HOSTNAME) return;
    const context = pageContext();
    if (!context) return;
    installMetaPixel(context);
    installTikTokPixel(context);
  }

  function trackTikTokCheckout(details) {
    if (location.hostname !== HOSTNAME) return;
    try {
      if (!window.ttq || typeof window.ttq.track !== "function") return;
      const context = pageContext() || {};
      const payload = tiktokPayload(
        {
          content_id: details && details.content_id ? details.content_id : context.content_id,
          content_name: details && details.content_name ? details.content_name : context.content_name,
          content_type: "product",
          value: details && typeof details.value === "number" ? details.value : context.value,
          currency: details && details.currency ? details.currency : context.currency,
        },
        details && details.description ? { description: details.description } : null,
      );
      // ClickButton records checkout intent. Cakto owns InitiateCheckout and CompletePayment.
      window.ttq.track("ClickButton", payload);
    } catch {
      /* Analytics must never stop a customer from opening the checkout. */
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
    TIKTOK_PIXEL_CODE,
    EN_PRICES,
    resolveAttribution,
    attributionSearch,
    checkoutUrl,
    applyLinks,
    trackTikTokCheckout,
  });
})();
