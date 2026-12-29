import { createFileRoute, useLocation } from "@tanstack/react-router";
import { BuyLink } from "@/components/buy-link";
import { attributionSearch, readAttributionParams } from "@/lib/attribution";
import { CHECKOUT_TOTAL, GUIDE_PRICE, SERVICE_FEE } from "@/lib/checkout";

export const Route = createFileRoute("/pt-br")({ component: Home, head: () => ({ meta: [{ title: "Mente Lógica — O Guia Definitivo" }, { name: "description", content: "100 desafios de raciocínio lógico com gabarito comentado." }], links: [{ rel: "canonical", href: "https://nwlmindlab.nwltecnologia.site/pt-br" }, { rel: "alternate", hrefLang: "en-US", href: "https://nwlmindlab.nwltecnologia.site/" }, { rel: "alternate", hrefLang: "pt-BR", href: "https://nwlmindlab.nwltecnologia.site/pt-br" }] }) });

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
              <p className="font-display text-sm font-semibold tracking-widest text-orange">
                EDIÇÃO ESPECIAL · E-BOOK EM PDF
              </p>
              <h1 className="mt-4 text-balance font-display text-5xl font-bold leading-none text-navy sm:text-6xl">
                Mente Lógica
              </h1>
              <p className="mt-4 max-w-lg text-pretty font-display text-2xl font-semibold leading-tight text-navy sm:text-3xl">
                {showThermometer
                  ? "18°, 21°, 24°, 27°, 30°… qual vem depois?"
                  : "100 desafios de lógica com gabarito comentado"}
              </p>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
                {showThermometer
                  ? "Este é o desafio 002. Confira o raciocínio e conheça os 100 desafios do guia, com três níveis e gabarito comentado."
                  : "Resolva problemas de dedução, padrões e cálculo mental. Registre seu raciocínio no caderno e compare com a solução passo a passo."}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <BuyLink position="hero">Quero o guia</BuyLink>
                <a href="#amostra" className="font-semibold text-navy underline underline-offset-4">
                  {showThermometer ? "Conferir a questão 002" : "Testar um desafio"}
                </a>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Guia: {GUIDE_PRICE} · Taxa de serviço: {SERVICE_FEE}.{" "}
                <strong className="text-lg text-navy">Total: {CHECKOUT_TOTAL}</strong>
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
              <p className="mt-3 text-paper/85">Edição de 100 desafios · PDF · Pagamento único</p>
              <div className="mt-6">
                <BuyLink position="offer">Quero o guia por {CHECKOUT_TOTAL}</BuyLink>
              </div>
              <p className="mt-3 text-sm text-paper/85">
                Guia: {GUIDE_PRICE} + taxa de serviço: {SERVICE_FEE}. Total: {CHECKOUT_TOTAL}.
              </p>
            </div>
            <div className="border-t border-paper/25 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <h3 className="font-display text-xl font-semibold">Dúvidas sobre a compra</h3>
              <details className="mt-3 border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Qual edição estou comprando?
                </summary>
                <p className="mt-2 text-paper/85">
                  A edição especial em PDF com 100 desafios e gabarito comentado. Os volumes de 300
                  e 500 desafios são edições separadas.
                </p>
              </details>
              <details className="border-b border-paper/25 py-3">
                <summary className="cursor-pointer font-semibold">
                  Como consulto minha compra?
                </summary>
                <p className="mt-2 text-paper/85">
                  Entre na{" "}
                  <a className="underline underline-offset-4" href="https://aluno.cakto.com.br/">
                    Área do Aluno da Cakto
                  </a>{" "}
                  com o mesmo e-mail informado no checkout.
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
        <BuyLink fullWidth position="mobile_sticky">Quero o guia por {CHECKOUT_TOTAL}</BuyLink>
      </div>
    </div>
  );
}
