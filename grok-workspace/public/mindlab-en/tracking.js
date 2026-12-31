'use strict';
// English landing integration. Cakto alone owns InitiateCheckout and Purchase/CompletePayment.
(() => {
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','src','sck'];
  const cfg = window.NWL_CONFIG?.tracking || {};
  const prices = window.NWL_CONFIG?.prices || window.NWL_BOOT?.EN_PRICES || {};
  const pixelId = typeof cfg.pixelId === 'string' && /^\d{8,24}$/.test(cfg.pixelId) && cfg.enabled === true && location.hostname === cfg.hostname && location.pathname === cfg.pathname ? cfg.pixelId : null;
  const tiktokPixelCode = typeof cfg.tiktokPixelCode === 'string' && cfg.enabled === true && location.hostname === cfg.hostname && location.pathname === cfg.pathname ? cfg.tiktokPixelCode : (window.NWL_BOOT?.TIKTOK_PIXEL_CODE && cfg.enabled === true && location.hostname === cfg.hostname && location.pathname === cfg.pathname ? window.NWL_BOOT.TIKTOK_PIXEL_CODE : null);
  function isPhoneLikeValue(value) {
    const digits = value.replace(/\D/g, '');
    if (digits.length < 10) return false;
    if (/[+().\s-]/.test(value) && /^\+?[\d().\s-]+$/.test(value)) return true;
    return /^\d+$/.test(value) && digits.length <= 13;
  }
  function checkoutUrl(base, search) {
    if (window.NWL_BOOT?.checkoutUrl) return window.NWL_BOOT.checkoutUrl(base, search);
    let url;
    try { url = new URL(base); } catch { return null; }
    if (url.origin !== 'https://pay.cakto.com.br' || url.username || url.password) return null;
    const incoming = new URLSearchParams(search);
    for (const key of keys) {
      const rawValue = incoming.get(key);
      if (!rawValue || rawValue.length > 240 || /[@<>]/u.test(rawValue)) continue;
      let unsafe = false;
      for (let i = 0; i < rawValue.length; i++) {
        const code = rawValue.charCodeAt(i);
        if (code <= 31 || code === 127) { unsafe = true; break; }
      }
      if (unsafe) continue;
      const value = rawValue.trim();
      if (!value || isPhoneLikeValue(value)) continue;
      url.searchParams.set(key, value);
    }
    const id = incoming.get('fbclid');
    if (id && /^[A-Za-z0-9_-]{1,512}$/u.test(id) && !/^\d+$/u.test(id)) url.searchParams.set('fbclid',id);
    const ttclid = incoming.get('ttclid');
    if (ttclid && ttclid.length <= 512 && /^[A-Za-z0-9._~-]+$/u.test(ttclid)) url.searchParams.set('ttclid', ttclid);
    return url.href;
  }
  function analytics(...args) {
    if (!pixelId) return;
    try { if (typeof window.fbq === 'function') window.fbq(...args); } catch { /* Never interrupt checkout. */ }
  }
  function tiktokTrack(event, payload) {
    if (!tiktokPixelCode && !window.__nwlTikTokPixelInitialized) return;
    try { if (window.ttq && typeof window.ttq.track === 'function') window.ttq.track(event, payload); } catch { /* Never interrupt checkout. */ }
  }
  function installTikTokFallback() {
    if (!tiktokPixelCode || window.__nwlTikTokPixelInitialized) return;
    window.__nwlTikTokPixelInitialized = true;
    try {
      if (!window.ttq || typeof window.ttq.load !== 'function') {
        window.TiktokAnalyticsObject = 'ttq';
        const ttq = window.ttq = window.ttq || [];
        ttq.methods = ['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];
        ttq.setAndDefer = function(target, method) { target[method] = function() { target.push([method].concat(Array.prototype.slice.call(arguments, 0))); }; };
        for (let i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.load = function(id) {
          const src = 'https://analytics.tiktok.com/i18n/pixel/events.js';
          ttq._i = ttq._i || {}; ttq._i[id] = []; ttq._i[id]._u = src;
          ttq._t = ttq._t || {}; ttq._t[id] = +new Date();
          ttq._o = ttq._o || {}; ttq._o[id] = {};
          const script = document.createElement('script');
          script.async = true; script.src = src + '?sdkid=' + id + '&lib=ttq';
          document.head.appendChild(script);
        };
      }
      window.ttq.load(tiktokPixelCode);
      window.ttq.page();
      window.ttq.track('ViewContent', {
        content_id: 'logic-puzzle-workbook-starter',
        content_name: 'The Logic Puzzle Workbook',
        content_type: 'product',
        value: Number(prices.starter) || 9.99,
        currency: 'USD',
      });
    } catch { /* Checkout and site remain usable if analytics is unavailable. */ }
  }
  function initialize() {
    if (!pixelId || window.__nwlEnglishPixelInitialized || window.__nwlPixelInitialized) {
      if (pixelId) installTikTokFallback();
      return;
    }
    window.__nwlEnglishPixelInitialized = true;
    window.__nwlPixelInitialized = true;
    try {
      if (typeof window.fbq !== 'function') {
        // Standard asynchronous Meta queue. No request is made unless configuration is explicitly enabled.
        const n = window.fbq = function() { if (n.callMethod) n.callMethod.apply(n,arguments); else n.queue.push(arguments); };
        if (!window._fbq) window._fbq = n;
        n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        const script = document.createElement('script');
        script.async = true; script.src = 'https://connect.facebook.net/en_US/fbevents.js';
        document.head.appendChild(script);
      }
      analytics('init',pixelId);
      analytics('trackSingle',pixelId,'PageView');
      analytics('trackSingle',pixelId,'ViewContent',{
        content_name:'The Logic Puzzle Workbook',
        value: Number(prices.starter) || 9.99,
        currency: 'USD',
      });
    } catch { /* Checkout and site remain usable if analytics is unavailable. */ }
    installTikTokFallback();
  }
  function trackCheckoutButton(offer, position) {
    if (!pixelId) return;
    analytics('trackSingleCustom',pixelId,'CheckoutButtonClick',{
      button_position: position,
      offer,
      value: Number(prices[offer]) || undefined,
      currency: 'USD',
    });
    const names = {
      starter: 'The Logic Puzzle Workbook',
      collection: 'The Logic Puzzle Workbook 3-Volume Collection',
      complete: 'The Logic Puzzle Workbook Complete Kit',
      volume2: 'The Logic Puzzle Workbook Volume 2',
      volume3: 'The Logic Puzzle Workbook Volume 3',
      toolkit: 'Puzzle Solver Toolkit',
      sprint: '14-Day Puzzle Sprint',
    };
    tiktokTrack('ClickButton', {
      content_id: 'logic-puzzle-workbook-' + offer,
      content_name: names[offer] || offer,
      content_type: 'product',
      value: Number(prices[offer]) || undefined,
      currency: 'USD',
      description: position,
    });
  }
  window.NWL_TRACKING = Object.freeze({checkoutUrl,initialize,trackCheckoutButton});
})();
