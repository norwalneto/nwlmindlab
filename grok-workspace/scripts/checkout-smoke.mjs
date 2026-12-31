import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { CHECKOUT_TOTAL, CHECKOUT_URL, GUIDE_PRICE } from "../src/lib/checkout.ts";

const productionOrigin = "https://nwlmindlab.nwltecnologia.site";
const requested = process.argv[2] ?? productionOrigin;
const origin = new URL(requested, productionOrigin).origin;
const englishUrl = new URL("/", origin).href;
const portugueseUrl = new URL("/pt-br", origin).href;
const metaCampaignId = "120212345678901234";
const tiktokCampaignId = "1789123456789012345";
const tiktokPixelCode = "DCR7LBBC77U9NOF4NUNG";

async function fetchHtml(pageUrl) {
  const response = await fetch(pageUrl, { signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200, `${pageUrl} deve responder com HTTP 200`);
  return { response, html: await response.text() };
}

function checkoutHrefs(html) {
  return [...html.matchAll(/href="(https:\/\/pay\.cakto\.com\.br\/[^"]+)"/g)].map(([, href]) => href);
}

async function verifyPortuguesePage() {
  const { response, html } = await fetchHtml(portugueseUrl);

  assert.ok(
    html.includes(`href="${productionOrigin}/pt-br"`) || html.includes(`href="${origin}/pt-br"`) || html.includes('href="/pt-br"'),
    "A página em português deve apontar o endereço principal para /pt-br",
  );
  assert.ok(html.includes(CHECKOUT_TOTAL), "O preço final da oferta deve aparecer na página");
  assert.ok(html.includes(GUIDE_PRICE), "A microcopy da taxa deve citar o valor do guia");
  assert.ok(html.includes("Garantia incondicional de 7 dias"), "A página deve mostrar a garantia de 7 dias");
  assert.ok(html.includes("Ver resposta comentada"), "A página deve incluir o desafio de amostra");
  assert.ok(html.includes("/covers/vol1.webp"), "A capa principal deve usar a imagem WebP otimizada");
  assert.ok(html.includes("/mindlab-boot.js"), "O boot de tracking deve carregar no HTML inicial");
  const boot = await fetchHtml(new URL("/mindlab-boot.js", origin).href);
  assert.ok(boot.html.includes(tiktokPixelCode), "O boot deve inicializar o TikTok Pixel NWLMindLab");
  assert.ok(boot.html.includes("ttq.load"), "O boot deve chamar ttq.load no Pixel do TikTok");
  assert.ok(html.includes("og:description"), "A página em português deve expor og:description");

  const destinations = checkoutHrefs(html);
  assert.ok(destinations.length >= 3, "A página deve oferecer compra em diferentes pontos");
  for (const destination of destinations) {
    assert.equal(
      destination.split("?")[0],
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

  const tiktokTagged = await fetchHtml(
    `${portugueseUrl}?utm_source=tiktok&utm_campaign=${tiktokCampaignId}&ttclid=TikTok_smoke`,
  );
  assert.ok(
    tiktokTagged.html.includes(`utm_campaign=${tiktokCampaignId}`),
    "IDs numéricos do TikTok devem chegar aos links de checkout no HTML inicial",
  );
  assert.ok(tiktokTagged.html.includes("ttclid=TikTok_smoke"), "O ttclid deve ser preservado no checkout");
  assert.ok(
    tiktokTagged.html.includes("/pt-br?utm_source=tiktok") || tiktokTagged.html.includes("/pt-br?utm_source=tiktok&amp;"),
    "O logo /pt-br deve manter o ttclid da campanha TikTok",
  );

  const thermometer = await fetchHtml(
    `${portugueseUrl}?utm_campaign=mente_logica_v1_novo&utm_content=i03_termometro_azul`,
  );
  assert.ok(
    thermometer.html.includes("18°, 21°, 24°, 27°, 30°"),
    "A variante termômetro deve continuar ativa com utm_campaign=mente_logica_v1_novo",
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
  assert.ok(html.includes("$9.99"), "O preço inicial em USD deve aparecer na página");
  assert.ok(html.includes("$28.99"), "O preço da coleção deve aparecer na página");
  assert.ok(html.includes("$36.99"), "O preço do Complete Kit deve aparecer na página");
  assert.ok(html.includes("From $9.99"), "O hero e a barra mobile devem ancorar em From $9.99");
  assert.ok(html.includes("includes $0.99 Cakto platform fee"), "A microcopy da taxa Cakto deve aparecer");
  assert.ok(html.includes("30-Day No-Questions-Asked Guarantee"), "A garantia de 30 dias deve aparecer");
  assert.ok(html.includes("/mindlab-boot.js"), "O Pixel e a preservação de UTM devem iniciar no HTML inicial");
  const boot = await fetchHtml(new URL("/mindlab-boot.js", origin).href);
  assert.ok(boot.html.includes(tiktokPixelCode), "O boot em inglês deve inicializar o TikTok Pixel NWLMindLab");
  assert.ok(
    html.includes("https://pay.cakto.com.br/mjz5czx_1562856"),
    "A página em inglês deve oferecer o checkout do Volume 1",
  );
  assert.ok(html.includes('data-offer="volume2"'), "Os checkouts avulsos devem permanecer no details");
  assert.doesNotMatch(html, /\$19\.90|\$52\.35|\$60\.75/, "Os preços antigos em USD não devem permanecer");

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

  const tiktokTagged = await fetchHtml(
    `${englishUrl}?utm_source=tiktok&utm_campaign=${tiktokCampaignId}&ttclid=TikTok_smoke`,
  );
  assert.ok(
    tiktokTagged.html.includes(`utm_campaign=${tiktokCampaignId}`),
    "O HTML inicial em inglês deve preservar IDs numéricos do TikTok nos checkouts",
  );
  assert.ok(tiktokTagged.html.includes("ttclid=TikTok_smoke"), "O HTML inicial em inglês deve preservar o ttclid");
  assert.ok(
    tiktokTagged.html.includes("/pt-br?utm_source=tiktok"),
    "O link de idioma deve manter o ttclid",
  );

  const completeHero = await fetchHtml(`${englishUrl}?utm_content=s03_complete_kit`);
  assert.ok(
    completeHero.html.includes("Get the Complete Logic Puzzle Kit"),
    "A variante Complete Kit deve alterar o hero em inglês",
  );
}

async function verifyUpsellPages() {
  const upsell2 = await fetchHtml(new URL("/mindlab-en/upsell-2.html", origin).href);
  const upsell3 = await fetchHtml(new URL("/mindlab-en/upsell-3.html", origin).href);
  assert.ok(upsell2.html.includes("/mindlab-boot.js"), "/mindlab-en/upsell-2.html deve carregar o Meta Pixel e o TikTok Pixel");
  assert.ok(upsell3.html.includes("/mindlab-boot.js"), "/mindlab-en/upsell-3.html deve carregar o Meta Pixel e o TikTok Pixel");
  assert.ok(upsell2.html.includes("$12.00"), "O upsell do Volume 2 deve mostrar $12.00");
  assert.ok(upsell3.html.includes("$15.00"), "O upsell do Volume 3 deve mostrar $15.00");
}

async function verifyAll() {
  await verifyPortuguesePage();
  await verifyEnglishPage();
  await verifyUpsellPages();
}

for (let attempt = 1; attempt <= 6; attempt++) {
  try {
    await verifyAll();
    console.log(`Páginas / e /pt-br, amostras, Pixels Meta/TikTok e links de compra verificados em ${origin}`);
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.log(`Tentativa ${attempt}: ${error.message}`);
    await delay(5000);
  }
}
