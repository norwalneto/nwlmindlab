import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { withEnglishAttribution } from "../src/lib/english-markup.ts";

const markup = readFileSync(new URL("../src/components/english-markup.html", import.meta.url), "utf8");

test("English SSR markup keeps Cakto links untouched without campaign params", () => {
  const html = withEnglishAttribution(markup, "");
  assert.match(html, /href="https:\/\/pay\.cakto\.com\.br\/mjz5czx_1562856"/);
  assert.match(html, /class="language-link" href="\/pt-br"/);
});

test("English SSR markup preserves Meta IDs, fbclid and the Portuguese language query", () => {
  const html = withEnglishAttribution(
    markup,
    "?utm_source=meta&utm_campaign=120212345678901234&fbclid=IwAR_test",
  );
  assert.match(
    html,
    /href="https:\/\/pay\.cakto\.com\.br\/mjz5czx_1562856\?utm_source=meta&amp;utm_campaign=120212345678901234&amp;fbclid=IwAR_test"/,
  );
  assert.match(html, /class="language-link" href="\/pt-br\?utm_source=meta&amp;utm_campaign=120212345678901234&amp;fbclid=IwAR_test"/);
  assert.doesNotMatch(html, /utm_campaign=12345678900/);
});
