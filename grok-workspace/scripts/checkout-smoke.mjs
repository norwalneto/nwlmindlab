import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { CHECKOUT_URL, GUIDE_PRICE } from "../src/lib/checkout.ts";

const productionOrigin = "https://nwlmindlab.nwltecnologia.site";
const requested = process.argv[2] ?? productionOrigin;
const origin = new URL(requested, productionOrigin).origin;
const englishUrl = new URL("/", origin).href;
const portugueseUrl = new URL("/pt-br", origin).href;
const metaCampaignId = "120212345678901234";

async function fetchHtml(pageUrl) {
  const response = await fetch(pageUrl, { signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200, `${pageUrl} deve responder com HTTP 200`);
  return { response, html: await response.text() };
}

async function verifyPortuguesePage() {
  const { response, html } = await fetchHtml(portugueseUrl);

  assert.ok(
    html.includes(`href="${productionOrigin}/pt-br"`) || html.includes(`href="${origin}/pt-br"`) || html.includes('href="/pt-br"'),
    "A página em português deve apontar o endereço principal para /pt-br",
  );
  assert.ok(html.includes(GUIDE_PRICE), "O preço da oferta deve aparecer na página");
  assert.ok(html.includes("Ver resposta comentada"), "A página deve incluir o desafio de amostra");
  assert.ok(html.includes("/covers/vol1.webp"), "A capa principal deve usar a imagem WebP otimizada");
  assert.ok(html.includes("/mindlab-boot.js"), "O boot de tracking deve carregar no HTML inicial");
  assert.ok(html.includes("og:description"), "A página em português deve expor og:description");

  const destinations = [...html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>Quero o guia/g)].map(
    ([, href]) => href,
  );
  assert.ok(destinations.length >= 3, "A página deve oferecer compra em diferentes pontos");
  for (const destination of destinations) {
    assert.equal(
      destination,
      CHECKOUT_URL,
      "Cada botão de compra deve apontar para a oferta ativa",
    );
  }

  const tagged = await fetchHtml(
    `${portugueseUrl}?utm_source=meta&utm_campaign=${metaCampaignId}&fbclid=IwAR_smoke`,
  );
  assert.ok(
    tagged.html.includes(`utm_campaign=${metaCampaignId}`),
    "IDs numéricos da Meta devem chegar aos links de checkout no HTML inicial",
  );
  assert.ok(tagged.html.includes("fbclid=IwAR_smoke"), "O fbclid deve ser preservado no checkout");
  assert.ok(
    tagged.html.includes(`/pt-br?utm_source=meta`) || tagged.html.includes("/pt-br?utm_source=meta&amp;"),
    "O logo /pt-br deve manter a query string da campanha",
  );

  for (const name of ["modulo-1.webp", "desafios-dedutivos.webp"]) {
    const url = new URL(`/amostra/${name}`, response.url);
    const image = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(10000) });
    assert.equal(image.status, 200, `A amostra ${name} deve estar disponível`);
    assert.match(image.headers.get("content-type") ?? "", /^image\/webp/);
  }

  const cover = await fetch(new URL("/covers/vol1.webp", response.url), {
    method: "HEAD",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(cover.status, 200, "A capa WebP deve estar disponível");
  assert.match(cover.headers.get("content-type") ?? "", /^image\/webp/);
}

async function verifyEnglishPage() {
  const { html } = await fetchHtml(englishUrl);
  assert.ok(html.includes("The Logic Puzzle Workbook"), "A página em inglês deve identificar a oferta");
  assert.ok(html.includes("$19.90"), "O preço inicial em USD deve aparecer na página");
  assert.ok(html.includes("/mindlab-boot.js"), "O Pixel e a preservação de UTM devem iniciar no HTML inicial");
  assert.ok(
    html.includes("https://pay.cakto.com.br/mjz5czx_1562856"),
    "A página em inglês deve oferecer o checkout do Volume 1",
  );

  const tagged = await fetchHtml(
    `${englishUrl}?utm_source=meta&utm_campaign=${metaCampaignId}&fbclid=IwAR_smoke`,
  );
  assert.ok(
    tagged.html.includes(`utm_campaign=${metaCampaignId}`),
    "O HTML inicial em inglês deve preservar IDs numéricos da Meta nos checkouts",
  );
  assert.ok(tagged.html.includes("fbclid=IwAR_smoke"), "O HTML inicial em inglês deve preservar o fbclid");
  assert.ok(
    tagged.html.includes("/pt-br?utm_source=meta"),
    "O link de idioma deve manter a query string",
  );
}

async function verifyUpsellPages() {
  for (const path of ["/mindlab-en/upsell-2.html", "/mindlab-en/upsell-3.html"]) {
    const { html } = await fetchHtml(new URL(path, origin).href);
    assert.ok(html.includes("/mindlab-boot.js"), `${path} deve carregar o Meta Pixel`);
  }
}

async function verifyAll() {
  await verifyPortuguesePage();
  await verifyEnglishPage();
  await verifyUpsellPages();
}

for (let attempt = 1; attempt <= 6; attempt++) {
  try {
    await verifyAll();
    console.log(`Páginas / e /pt-br, amostras, Pixel e links de compra verificados em ${origin}`);
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.log(`Tentativa ${attempt}: ${error.message}`);
    await delay(5000);
  }
}
