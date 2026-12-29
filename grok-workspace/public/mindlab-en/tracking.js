'use strict';
// English landing integration. Cakto alone owns InitiateCheckout and Purchase.
(() => {
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','src','sck'];
  const cfg = window.NWL_CONFIG?.tracking || {};
  const prices = window.NWL_CONFIG?.prices || window.NWL_BOOT?.EN_PRICES || {};
  const pixelId = typeof cfg.pixelId === 'string' && /^\d{8,24}$/.test(cfg.pixelId) && cfg.enabled === true && location.hostname === cfg.hostname && location.pathname === cfg.pathname ? cfg.pixelId : null;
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
    return url.href;
  }
  function analytics(...args) {
    if (!pixelId) return;
    try { if (typeof window.fbq === 'function') window.fbq(...args); } catch { /* Never interrupt checkout. */ }
  }
  function initialize() {
    if (!pixelId || window.__nwlEnglishPixelInitialized || window.__nwlPixelInitialized) return;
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
        value: Number(prices.starter) || 19.9,
        currency: 'USD',
      });
    } catch { /* Checkout and site remain usable if analytics is unavailable. */ }
  }
  function trackCheckoutButton(offer, position) {
    if (!pixelId) return;
    analytics('trackSingleCustom',pixelId,'CheckoutButtonClick',{
      button_position: position,
      offer,
      value: Number(prices[offer]) || undefined,
      currency: 'USD',
    });
  }
  window.NWL_TRACKING = Object.freeze({checkoutUrl,initialize,trackCheckoutButton});
})();
