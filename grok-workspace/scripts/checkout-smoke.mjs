import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { CHECKOUT_URL, GUIDE_PRICE } from "../src/lib/checkout.ts";

const productionUrl = "https://nwlmindlab.nwltecnologia.site/";
const pageUrl = process.argv[2] ?? productionUrl;

async function verifyCheckoutPage() {
  const response = await fetch(pageUrl, { signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200, "A página deve responder com HTTP 200");
  const html = await response.text();

  assert.ok(
    html.includes(`href="${productionUrl}"`),
    "O endereço principal deve usar o subdomínio",
  );
  assert.ok(html.includes(GUIDE_PRICE), "O preço da oferta deve aparecer na página");
  assert.ok(html.includes("Ver resposta comentada"), "A página deve incluir o desafio de amostra");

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

  for (const name of ["modulo-1.webp", "desafios-dedutivos.webp"]) {
    const url = new URL(`/amostra/${name}`, response.url);
    const image = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(10000) });
    assert.equal(image.status, 200, `A amostra ${name} deve estar disponível`);
    assert.match(image.headers.get("content-type") ?? "", /^image\/webp/);
  }
}

for (let attempt = 1; attempt <= 6; attempt++) {
  try {
    await verifyCheckoutPage();
    console.log(`Página, amostras e links de compra verificados em ${pageUrl}`);
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.log(`Tentativa ${attempt}: ${error.message}`);
    await delay(5000);
  }
}
