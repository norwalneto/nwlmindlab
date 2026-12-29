import { createFileRoute, useLocation } from "@tanstack/react-router";
import { BuyLink } from "@/components/buy-link";
import { attributionSearch, readAttributionParams } from "@/lib/attribution";
import { CHECKOUT_TOTAL, GUIDE_PRICE, SERVICE_FEE } from "@/lib/checkout";

export const Route = createFileRoute("/pt-br")({ component: Home, head: () => ({ meta: [{ title: "Mente Lógica — O Guia Definitivo" }, { name: "description", content: "100 desafios de lógica com gabarito comentado passo a passo." }], links: [{ rel: "canonical", href: "https://nwlmindlab.nwltecnologia.site/pt-br" }, { rel: "alternate", hrefLang: "en-US", href: "https://nwlmindlab.nwltecnologia.site/" }, { rel: "alternate", hrefLang: "pt-BR", href: "https://nwlmindlab.nwltecnologia.site/pt-br" }] }) });

const modules = [
  {
    title: "Desafios dedutivos",
    text: "Use premissas para chegar a uma conclusão e identifique falhas no raciocínio.",
  },
  {
    title: "Jogos cerebrais",
    text: "Encontre padrões, organize informações e resolva enigmas.",
  },
  {
    title: "Lógica matemática",
    text: "Pratique cálculo mental, sequências e problemas de lógica com números.",
  },
  {
    title: "Puzzles criativos",
    text: "Explore novas interpretações e combine pistas em desafios mais abertos.",
  },
];

const thermometerCreatives = new Set(["i03_termometro_azul", "i04_termometro_lapis", "v02_termometro"]);

function Home() {
  const search = useLocation({ select: (location) => location.searchStr });
  const params = new URLSearchParams(search);
  const localeQuery = attributionSearch(readAttributionParams(search));
  const englishHref = "/" + localeQuery;
  const portugueseHref = "/pt-br" + localeQuery;
  const showThermometer =
    params.get("utm_campaign") === "mente_logica_v1_novo" &&
    thermometerCreatives.has(params.get("utm_content") ?? "");

  return (
    <div className="pb-[calc(--spacing(24)+env(safe-area-inset-bottom))] md:pb-0">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
          <a href={portugueseHref} className="font-display text-sm font-bold tracking-widest text-navy">
            NWL MINDLAB
          </a>
          <a href={englishHref} lang="en" className="text-sm font-semibold underline md:hidden">English</a>
          <nav aria-label="Nesta página" className="flex gap-5 text-sm font-semibold text-navy">
            <a href="#amostra" className="py-2 hover:underline">
              Amostra
            </a>
            <a href="#conteudo" className="py-2 hover:underline">
              Conteúdo
            </a>
          </nav>
          <div className="hidden md:block">
            <BuyLink position="header">Quero o guia</BuyLink>
            <a href={englishHref} lang="en" className="ml-4 text-sm font-semibold underline">English</a>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 sm:px-8 md:grid-cols-2 md:py-20">
            <div>
              <p className="inline-flex items-center rounded-full bg-paper px-3 py-1 font-display text-xs font-semibold tracking-widest text-orange">
                ACESSO IMEDIATO EM PDF
              </p>
              <p className="mt-4 font-display text-sm font-semibold tracking-widest text-orange">
                EDIÇÃO ESPECIAL EM PDF · ACESSO IMEDIATO
              </p>
              <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
                {showThermometer
                  ? "18°, 21°, 24°, 27°, 30°… qual vem depois?"
                  : "100 desafios de lógica com gabarito comentado passo a passo."}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
                {showThermometer
                  ? "Confira o raciocínio do Desafio 002 abaixo e desbloqueie os 100 desafios do Mente Lógica com solução comentada."
                  : "Treine dedução, padrões e cálculo mental em 10 minutos por dia — e entenda exatamente como chegar em cada resposta."}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <BuyLink position="hero">Baixar o Guia Agora — {CHECKOUT_TOTAL}</BuyLink>
                <a href="#amostra" className="font-semibold text-navy underline underline-offset-4">
                  {showThermometer ? "Ver resposta do Desafio 002 ↓" : "Testar 1 desafio grátis ↓"}
                </a>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Acesso imediato em PDF · Pagamento único · PIX, Cartão, Apple Pay ou Google Pay
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <strong className="text-lg text-navy">{CHECKOUT_TOTAL}</strong>
                {" "}valor final. Já inclui taxa da plataforma ({GUIDE_PRICE} + {SERVICE_FEE}).
              </p>
            </div>
            <div className="flex justify-center rounded-lg border border-line bg-paper p-6 sm:p-9">
              <img
                src="/covers/vol1.webp"
                alt="Capa de Mente Lógica: O Guia Definitivo, edição especial com 100 desafios"
                width={1190}
                height={1684}
                fetchPriority="high"
                className="h-auto w-52 shadow-xl sm:w-64 md:w-72"
              />
            </div>
          </div>
        </section>

        <section id="amostra" className="scroll-mt-6 border-y border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
            <h2 className="font-display text-3xl font-semibold text-navy">
              Experimente um desafio
            </h2>
            <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:items-start">
              <article className="rounded-lg border border-line bg-cream p-5 sm:p-8">
                <p className="text-sm font-semibold text-orange">{showThermometer ? "Desafio 002 · Sequência dedutiva" : "Desafio 001 · Dedução lógica"}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-navy">
                  {showThermometer ? "Qual é a próxima temperatura?" : "O que sabemos sobre Carla?"}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-ink">
                  {showThermometer
                    ? "Um termômetro registrou 18°, 21°, 24°, 27° e 30°. Se o padrão continuar, qual será a próxima temperatura?"
                    : "Todos os músicos que tocam na orquestra estudam pelo menos duas horas por dia. Carla toca na orquestra. O que podemos afirmar com certeza sobre ela?"}
                </p>
                <details className="mt-6 border-t border-line pt-3">
                  <summary className="cursor-pointer py-2 font-semibold text-navy">
                    Ver resposta comentada
                  </summary>
                  <p className="mt-2 leading-relaxed text-ink">
                    {showThermometer
                      ? "33°. Cada medição sobe 3° em relação à anterior: de 18° para 21°, de 21° para 24°, e assim por diante. Seguindo a mesma regra, 30° + 3° = 33°."
                      : "Carla estuda pelo menos duas horas por dia. A regra vale para todos os músicos da orquestra. Como Carla faz parte desse grupo, a regra também vale para ela."}
                  </p>
                </details>
              </article>
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                <figure>
                  <a href="/amostra/modulo-1.webp" aria-label="Ampliar a abertura do módulo">
                    <img
                      src="/amostra/modulo-1.webp"
                      alt="Abertura do módulo Desafios Dedutivos, com os níveis dos exercícios."
                      width={778}
                      height={1100}
                      loading="lazy"
                      className="h-auto w-full rounded border border-line"
                    />
                  </a>
                  <figcaption className="mt-2 text-sm text-muted">Abertura do módulo</figcaption>
                </figure>
                <figure>
                  <a
                    href="/amostra/desafios-dedutivos.webp"
                    aria-label="Ampliar a página de exercícios"
                  >
                    <img
                      src="/amostra/desafios-dedutivos.webp"
                      alt="Página com os desafios 001 e 002 e espaços para anotar premissas e respostas."
                      width={778}
                      height={1100}
                      loading="lazy"
                      className="h-auto w-full rounded border border-line"
                    />
                  </a>
                  <figcaption className="mt-2 text-sm text-muted">Página de exercícios</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section id="conteudo" className="scroll-mt-6 bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
            <h2 className="font-display text-3xl font-semibold text-navy">O que vem no guia</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
              São 72 páginas com 100 desafios em três níveis de dificuldade, espaços para resolver e
              as 100 soluções comentadas no final.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {modules.map((module) => (
                <li key={module.title} className="rounded-lg border border-line bg-paper p-5">
                  <h3 className="font-display text-xl font-semibold text-navy">{module.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{module.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="comprar" className="scroll-mt-6 bg-navy text-paper">
          <div className="mx-auto grid max-w-6xl gap-9 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-start md:py-20">
            <div>
              <h2 className="font-display text-3xl font-semibold">
                Mente Lógica: O Guia Definitivo
              </h2>
              <ul className="mt-4 grid gap-2 text-paper/90">
                <li>72 páginas em PDF prontas para imprimir ou ler no celular/tablet</li>
                <li>100 desafios em 4 módulos e 3 níveis de dificuldade</li>
                <li>Gabarito completo com as 100 soluções comentadas passo a passo</li>
              </ul>
              <div className="mt-6">
                <BuyLink position="offer">Quero os 100 Desafios — {CHECKOUT_TOTAL}</BuyLink>
              </div>
              <p className="mt-3 text-sm text-paper/85">
                Pagamento único sem assinatura. Valor final já inclui taxa da plataforma ({GUIDE_PRICE} + {SERVICE_FEE}).
              </p>
              <div className="mt-6 rounded-lg border border-paper/25 p-4">
                <h3 className="font-display text-xl font-semibold">Garantia incondicional de 7 dias</h3>
                <p className="mt-2 text-paper/85">
                  Baixe o PDF e teste os primeiros desafios na prática. Se o material não for o que você esperava, basta solicitar o reembolso em até 7 dias pela Cakto e devolvemos 100% do seu dinheiro.
                </p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                <li className="rounded-full bg-paper/10 px-3 py-1">Pix</li>
                <li className="rounded-full bg-paper/10 px-3 py-1">Cartão</li>
                <li className="rounded-full bg-paper/10 px-3 py-1">Acesso imediato</li>
              </ul>
            </div>
            <div className="border-t border-paper/25 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <h3 className="font-display text-xl font-semibold">Dúvidas sobre a compra</h3>
              <details className="mt-3 border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Como recebo o guia após o pagamento?
                </summary>
                <p className="mt-2 text-paper/85">
                  Depois da aprovação do pagamento, o acesso digital é liberado. Siga o e-mail de confirmação da Cakto e use o mesmo endereço informado no checkout. Se precisar, entre na{" "}
                  <a className="underline underline-offset-4" href="https://aluno.cakto.com.br/">
                    Área do Aluno da Cakto
                  </a>
                  .
                </p>
              </details>
              <details className="border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Posso imprimir ou resolver no celular/tablet?
                </summary>
                <p className="mt-2 text-paper/85">
                  Sim. O guia tem 72 páginas em PDF e pode ser impresso ou lido no celular ou no tablet.
                </p>
              </details>
              <details className="border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Preciso ser bom em matemática?
                </summary>
                <p className="mt-2 text-paper/85">
                  Não. Os desafios treinam dedução, padrões e cálculo mental em níveis progressivos. O gabarito comentado mostra o raciocínio passo a passo.
                </p>
              </details>
              <details className="border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Como funciona a garantia de 7 dias?
                </summary>
                <p className="mt-2 text-paper/85">
                  Baixe o PDF e teste os primeiros desafios. Se o material não for o que você esperava, solicite o reembolso em até 7 dias pela Cakto e devolvemos 100% do valor.
                </p>
              </details>
              <details className="border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Qual edição estou comprando?
                </summary>
                <p className="mt-2 text-paper/85">
                  A edição especial em PDF com 100 desafios e gabarito comentado. Os volumes de 300
                  e 500 desafios são edições separadas.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-6 text-sm text-muted sm:px-8">
          © 2026 NWL MindLab
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper px-3 pt-3 pb-[calc(--spacing(3)+env(safe-area-inset-bottom))] md:hidden">
        <BuyLink fullWidth position="mobile_sticky">Baixar Guia em PDF — {CHECKOUT_TOTAL}</BuyLink>
      </div>
    </div>
  );
}
