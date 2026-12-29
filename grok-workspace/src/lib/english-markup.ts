import { appendAttribution, attributionSearch, readAttributionParams } from "./attribution.ts";

const CAKTO_HREF = /href="(https:\/\/pay\.cakto\.com\.br\/[^"]+)"/g;

function escapeHtmlAttr(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

/** Stamp campaign parameters onto the static English landing markup during SSR. */
export function withEnglishAttribution(markup: string, search: string): string {
  const attribution = readAttributionParams(search);
  const query = attributionSearch(attribution);
  const withCheckout = markup.replace(CAKTO_HREF, (_match, href: string) => {
    return `href="${escapeHtmlAttr(appendAttribution(href, search))}"`;
  });
  return withCheckout.replace(
    'class="language-link" href="/pt-br"',
    `class="language-link" href="${escapeHtmlAttr(`/pt-br${query}`)}"`,
  );
}
