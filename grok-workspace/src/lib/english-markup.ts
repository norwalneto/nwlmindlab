import { appendAttribution, attributionSearch, readAttributionParams } from "./attribution.ts";

const CAKTO_HREF = /href="(https:\/\/pay\.cakto\.com\.br\/[^"]+)"/g;

const HERO_DEFAULT = {
  eyebrow: "PRINTABLE LOGIC PUZZLE WORKBOOKS · ENGLISH (US LETTER PDF)",
  title: "1,000 logic puzzles with step-by-step solutions—not just an answer key.",
  lead: "Worked explanations, not just answer keys. Start with Volume 1 for $9.99 or unlock the Complete Kit (all 3 progressive volumes + 2 bonus tools). Print at home or solve on your tablet.",
};

const HERO_VARIANTS: Record<string, typeof HERO_DEFAULT> = {
  collection: {
    eyebrow: "3-VOLUME LOGIC COLLECTION · INSTANT PDF",
    title: "Liked the challenge? Unlock 1,000 logic puzzles with worked solutions.",
    lead: "Warm up with a real puzzle below, then start with Volume 1 for $9.99 or grab the full 3-Volume Collection for $28.99.",
  },
  complete: {
    eyebrow: "THE COMPLETE KIT · 3 VOLUMES + 2 BONUS WORKBOOKS",
    title: "Get the Complete Logic Puzzle Kit: 1,000 puzzles + 2 bonus tools.",
    lead: "All 3 progressive PDF workbooks, step-by-step solutions for every puzzle, plus the 8-sheet Solver Toolkit and 14-Day Puzzle Sprint—$36.99 final total.",
  },
};

function escapeHtmlAttr(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

function escapeHtmlText(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function heroVariantFor(content: string | undefined): typeof HERO_DEFAULT {
  const token = (content ?? "").toLowerCase();
  if (!token) return HERO_DEFAULT;
  if (token.includes("s03_complete_kit") || token === "i06" || token.startsWith("i06_") || token.includes("_i06")) {
    return HERO_VARIANTS.complete;
  }
  if (token === "v03" || token === "v04" || token.startsWith("v03_") || token.startsWith("v04_") || token.includes("_v03") || token.includes("_v04")) {
    return HERO_VARIANTS.collection;
  }
  return HERO_DEFAULT;
}

function applyHeroVariant(markup: string, search: string): string {
  const variant = heroVariantFor(readAttributionParams(search).utm_content);
  if (variant === HERO_DEFAULT) return markup;
  return markup
    .replace(
      `data-hero="eyebrow"><span class="dot"></span> ${HERO_DEFAULT.eyebrow}`,
      `data-hero="eyebrow"><span class="dot"></span> ${escapeHtmlText(variant.eyebrow)}`,
    )
    .replace(`data-hero="title">${HERO_DEFAULT.title}`, `data-hero="title">${escapeHtmlText(variant.title)}`)
    .replace(`data-hero="lead">${HERO_DEFAULT.lead}`, `data-hero="lead">${escapeHtmlText(variant.lead)}`);
}

/** Stamp campaign parameters onto the static English landing markup during SSR. */
export function withEnglishAttribution(markup: string, search: string): string {
  const attribution = readAttributionParams(search);
  const query = attributionSearch(attribution);
  const withCheckout = applyHeroVariant(markup, search).replace(CAKTO_HREF, (_match, href: string) => {
    return `href="${escapeHtmlAttr(appendAttribution(href, search))}"`;
  });
  return withCheckout.replace(
    'class="language-link" href="/pt-br"',
    `class="language-link" href="${escapeHtmlAttr(`/pt-br${query}`)}"`,
  );
}
