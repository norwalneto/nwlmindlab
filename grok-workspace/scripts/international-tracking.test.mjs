import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const config = readFileSync(new URL("../public/mindlab-en/config.js", import.meta.url), "utf8");
const tracking = readFileSync(new URL("../public/mindlab-en/tracking.js", import.meta.url), "utf8");
function make(hostname, pathname) {
  const calls = [];
  const ttqCalls = [];
  const window = {
    fbq: (...args) => calls.push(args),
    ttq: {
      load: (...args) => ttqCalls.push(["load", ...args]),
      page: (...args) => ttqCalls.push(["page", ...args]),
      track: (...args) => ttqCalls.push(["track", ...args]),
    },
  };
  const context = vm.createContext({window,location:{hostname,pathname},URL,URLSearchParams,document:{head:{appendChild(){throw Error("Unexpected external network loader")}}}});
  vm.runInContext(config,context);vm.runInContext(tracking,context);
  return { calls, ttqCalls, t: window.NWL_TRACKING, config: window.NWL_CONFIG };
}
test("production English root uses the explicitly authorized dataset once; never Cakto-owned events",()=>{
  const {calls,ttqCalls,t,config}=make("nwlmindlab.nwltecnologia.site","/");
  t.initialize();t.initialize();
  for (const offer of Object.keys(config.checkout)) t.trackCheckoutButton(offer,"offer");
  assert.equal(calls.length,10);
  assert.deepEqual(calls.slice(0,3).map(x=>x.slice(0,3)),[
    ["init","1159090566977884"],
    ["trackSingle","1159090566977884","PageView"],
    ["trackSingle","1159090566977884","ViewContent"]]);
  assert.ok(calls.slice(3).every(x=>x[0]==="trackSingleCustom" && x[2]==="CheckoutButtonClick"));
  assert.equal(calls[2][3].currency, "USD");
  assert.equal(calls[2][3].value, 9.99);
  assert.equal(calls[3][3].currency, "USD");
  assert.equal(typeof calls[3][3].value, "number");
  assert.equal(calls[3][3].value, 9.99);
  assert.equal(calls[4][3].value, 28.99);
  assert.equal(calls[5][3].value, 36.99);
  assert.deepEqual(ttqCalls.slice(0,3).map(x=>x.slice(0,2)),[
    ["load","DCR7LBBC77U9NOF4NUNG"],
    ["page"],
    ["track","ViewContent"]]);
  assert.equal(ttqCalls[2][2].currency, "USD");
  assert.equal(ttqCalls[2][2].value, 9.99);
  assert.equal(ttqCalls[2][2].content_id, "logic-puzzle-workbook-starter");
  assert.equal(ttqCalls.filter(x=>x[0]==="track" && x[1]==="ClickButton").length, 7);
  assert.equal(ttqCalls[3][2].value, 9.99);
  assert.equal(ttqCalls[4][2].value, 28.99);
  assert.equal(ttqCalls[5][2].value, 36.99);
  assert.equal(ttqCalls.some(x=>x[1]==="InitiateCheckout" || x[1]==="CompletePayment" || x[1]==="Purchase"), false);
  assert.doesNotMatch(tracking, /ttq\.track\(['"](?:InitiateCheckout|CompletePayment|Purchase)/);
});
test("English config prices stay aligned with the boot source of truth",()=>{
  const boot = readFileSync(new URL("../public/mindlab-boot.js", import.meta.url), "utf8");
  assert.match(boot, /starter:\s*9\.99/);
  assert.match(boot, /collection:\s*28\.99/);
  assert.match(boot, /complete:\s*36\.99/);
  assert.match(boot, /volume2:\s*12/);
  assert.match(boot, /volume3:\s*15/);
  assert.match(config, /NWL_BOOT\.EN_PRICES/);
  assert.match(config, /DCR7LBBC77U9NOF4NUNG/);
  const {config: loaded}=make("localhost","/");
  assert.equal(loaded.prices.starter, 9.99);
  assert.equal(loaded.prices.collection, 28.99);
  assert.equal(loaded.prices.complete, 36.99);
  assert.equal(loaded.prices.volume2, 12);
  assert.equal(loaded.prices.volume3, 15);
});
test("English tracking is off on BR, development and wrong production routes",()=>{
  for (const [h,p] of [["nwlmindlab.nwltecnologia.site","/pt-br"],["localhost","/"],["nwlmindlab.nwltecnologia.site","/en/"]]){
    const {calls,ttqCalls,t}=make(h,p);t.initialize();t.trackCheckoutButton("starter","offer");assert.equal(calls.length,0);assert.equal(ttqCalls.length,0);
  }
});
test("all seven offers get safe campaign tags without private fields",()=>{
  const {t,config}=make("localhost","/");
  for (const href of Object.values(config.checkout)){
    const url=new URL(t.checkoutUrl(href,"?utm_source=first&utm_source=second&utm_campaign=120212345678901234&fbclid=Test_opaque&email=bad%40example.test&redirect=https%3A%2F%2Fevil.test&utm_term=12345678900"));
    assert.equal(url.origin,"https://pay.cakto.com.br");
    assert.deepEqual(Object.fromEntries(url.searchParams),{utm_source:"first",utm_campaign:"120212345678901234",fbclid:"Test_opaque"});
  }
  assert.equal(t.checkoutUrl("https://pay.cakto.com.br.evil.test/foo",""),null);
});
test("English checkout fallback preserves ttclid and 19-digit TikTok IDs",()=>{
  const {t,config}=make("localhost","/");
  const href = Object.values(config.checkout)[0];
  const url=new URL(t.checkoutUrl(href,"?utm_source=tiktok&utm_campaign=1789123456789012345&ttclid=E.C.P.TikTokClick&utm_term=12345678900"));
  assert.deepEqual(Object.fromEntries(url.searchParams),{utm_source:"tiktok",utm_campaign:"1789123456789012345",ttclid:"E.C.P.TikTokClick"});
});
