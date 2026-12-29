'use strict';
const config = window.NWL_CONFIG || {};
window.NWL_TRACKING.initialize();
const langLink = document.querySelector(".language-link");
const attributionSearch = window.NWL_BOOT?.attributionSearch
  ? window.NWL_BOOT.attributionSearch(window.NWL_BOOT.resolveAttribution(window.location.search))
  : (() => {
      const tagSource = window.NWL_TRACKING.checkoutUrl(config.checkout?.starter, window.location.search);
      return tagSource ? new URL(tagSource).search : "";
    })();
if (langLink) langLink.href = "/pt-br" + attributionSearch;
window.NWL_BOOT?.applyLinks?.();
document.querySelectorAll('[data-offer]').forEach(el => {
  const offer = el.dataset.offer;
  const url = config.checkout?.[offer];
  const enabled = config.checkoutEnabled?.[offer] === true;
  const safeHref = enabled ? window.NWL_TRACKING.checkoutUrl(url,window.location.search) : null;
  if (!safeHref) {
    if (el instanceof HTMLAnchorElement) {
      el.removeAttribute('href'); el.setAttribute('aria-disabled','true'); el.setAttribute('tabindex','-1');
    } else { el.disabled = true; el.setAttribute('aria-disabled','true'); }
    return;
  }
  if (el instanceof HTMLAnchorElement) {
    el.href = safeHref; el.removeAttribute('aria-disabled'); el.removeAttribute('tabindex');
  } else {
    const link = document.createElement('a');
    link.className = el.className;
    link.href = safeHref;
    link.dataset.offer = offer;
    link.textContent = el.dataset.label || 'Get this set →';
    el.replaceWith(link);
  }
  const actualLink = [...document.querySelectorAll('a[data-offer]')].find(a => a.dataset.offer === offer);
  if (actualLink) actualLink.addEventListener('click', () => {
    const position = actualLink.closest('.individual-offers') ? 'individual_offer' : 'offer';

    window.NWL_TRACKING.trackCheckoutButton(offer,position);
  });
  document.querySelectorAll('[data-availability]').forEach(note => {
    if (note.dataset.availability === offer) note.hidden = true;
  });
});
const choices = [...document.querySelectorAll('[data-answer]')];
const result = document.querySelector('.result');
choices.forEach(button => button.addEventListener('click', () => {
  choices.forEach(el => {el.classList.remove('correct','incorrect'); el.setAttribute('aria-pressed','false');});
  const correct = button.dataset.answer === 'true';
  button.classList.add(correct ? 'correct' : 'incorrect');
  button.setAttribute('aria-pressed','true');
  if (result) {
    result.textContent = correct ? 'Correct! 33°. 21° − 18° = 3°. The readings rise by 3° each time, so 30° + 3° = 33°.' : 'Not quite. Compare two consecutive readings. How much does the temperature increase?';
    result.classList.toggle('positive',correct);
    result.classList.toggle('negative',!correct);
  }
}));
const reveal = document.getElementById('reveal');
if (reveal) { reveal.setAttribute('aria-expanded','false');reveal.setAttribute('aria-controls','worked'); reveal.addEventListener('click',()=> {
  const worked = document.getElementById('worked');
  worked.hidden = !worked.hidden;
  reveal.textContent = worked.hidden ? 'Show the worked solution' : 'Hide the worked solution';
  reveal.setAttribute('aria-expanded',String(!worked.hidden));
});}
const dialog = document.getElementById('preview-dialog');
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
  if (!dialog) return;
  document.getElementById('dialog-image').src = button.dataset.preview;
  document.getElementById('preview-caption').textContent = button.dataset.caption;
  dialog.showModal();
}));
document.getElementById('close-dialog')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',ev=>{if(ev.target === dialog)dialog.close();});
const mobileBar = document.querySelector('.mobile-bar');
const hero = document.getElementById('top');
if (mobileBar && hero && 'IntersectionObserver' in window) {
  const syncMobileBar = (heroVisible) => {
    const show = !heroVisible && window.matchMedia('(max-width:760px)').matches;
    mobileBar.hidden = !show;
    mobileBar.classList.toggle('is-visible', show);
  };
  const observer = new IntersectionObserver((entries) => {
    syncMobileBar(Boolean(entries[0]?.isIntersecting));
  }, { threshold: 0 });
  observer.observe(hero);
  window.addEventListener('resize', () => {
    const rect = hero.getBoundingClientRect();
    syncMobileBar(rect.bottom > 0 && rect.top < window.innerHeight);
  });
}
const endpoint=config.optinEndpoint;
if (endpoint && /^https:\/\//.test(endpoint)) {
  const optin=document.getElementById('optin'); optin.hidden=false;
  document.getElementById('email-form').addEventListener('submit', async e=>{
    e.preventDefault();
    const form=e.currentTarget, status=document.getElementById('optin-result');
    const button=form.querySelector('button');button.disabled=true;status.textContent='Submitting…';
    try {
      const data=new FormData(form);
      const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:data.get('email'),consent:data.get('consent')==='on'})});
      if(!r.ok)throw new Error();
      status.textContent='Thank you! Your subscription request was received.';form.reset();
    } catch {status.textContent='Could not subscribe right now. Please try again later.';}
    finally {button.disabled=false;}
  });
}
