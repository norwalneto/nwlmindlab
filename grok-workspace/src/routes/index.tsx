import { createFileRoute } from "@tanstack/react-router";
import { BuyLink } from "@/components/buy-link";

export const Route = createFileRoute("/")({ component: Home });

const includes = [
  {
    title: "100 desafios",
    text: "Uma sequência progressiva, do aquecimento ao modo mais difícil.",
  },
  {
    title: "Gabarito comentado",
    text: "A resposta e o passo a passo ficam no final. Tente antes de olhar.",
  },
  {
    title: "Quatro módulos",
    text: "Dedução, jogos cerebrais, lógica matemática e puzzles criativos.",
  },
  {
    title: "Espaço para resolver",
    text: "Cada desafio tem linhas para premissas, cálculo e a sua resposta.",
  },
] as const;

function Home() {
  return (
    <div className="pb-[calc(--spacing(24)+env(safe-area-inset-bottom))] md:pb-0">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <p className="font-display text-sm font-semibold tracking-widest text-navy">
            NWL MINDLAB
          </p>
          <div className="hidden md:block">
            <BuyLink>Quero o guia</BuyLink>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-cream">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
            <div>
              <p className="font-display text-sm font-semibold tracking-widest text-orange">
                DECODIFIQUE O IMPOSSÍVEL
              </p>
              <h1 className="mt-3 font-display text-5xl font-semibold leading-none text-balance text-navy md:text-6xl">
                Mente Lógica
              </h1>
              <p className="mt-3 font-display text-2xl font-medium text-ink">
                O Guia Definitivo
              </p>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-muted">
                100 desafios para treinar dedução, atenção e cálculo mental.
                Você resolve no próprio material e confere o gabarito comentado
                no final.
              </p>
              <div className="mt-8">
                <BuyLink>Quero o guia agora</BuyLink>
              </div>
              <p className="mt-3 text-sm text-muted">
                PDF digital. O acesso sai depois da confirmação do pagamento.
              </p>
            </div>

            <div className="flex justify-center">
              <img
                src="/covers/vol1.jpg"
                alt="Capa de Mente Lógica: O Guia Definitivo, edição especial com 100 desafios"
                className="w-44 border border-line shadow-md sm:w-56 md:w-72"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-paper">
          <div className="mx-auto max-w-5xl px-5 py-14 md:py-16">
            <h2 className="font-display text-2xl font-semibold text-navy">
              O que você leva
            </h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item.title}>
                  <p className="font-display text-xl font-semibold text-navy">
                    {item.title}
                  </p>
                  <p className="mt-2 max-w-md leading-relaxed text-pretty text-muted">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <BuyLink>Garantir meu acesso</BuyLink>
              <p className="mt-3 text-sm text-muted">
                Um pagamento. O guia completo, em PDF.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-cream">
          <div className="mx-auto max-w-5xl px-5 py-14 md:py-16">
            <h2 className="font-display text-2xl font-semibold text-navy">
              Três ritmos. Um hábito.
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              <li>
                <p className="font-display text-lg font-semibold text-navy">
                  1 minuto
                </p>
                <p className="mt-2 text-pretty text-muted">
                  Aquecimento. Regra direta, leitura atenta, resposta rápida.
                </p>
              </li>
              <li>
                <p className="font-display text-lg font-semibold text-navy">
                  2 minutos
                </p>
                <p className="mt-2 text-pretty text-muted">
                  Desafio. Cruze as premissas e organize o cálculo em duas etapas.
                </p>
              </li>
              <li>
                <p className="font-display text-lg font-semibold text-navy">
                  3 minutos
                </p>
                <p className="mt-2 text-pretty text-muted">
                  Modo ultra. Desconfie da primeira intuição e teste a hipótese.
                </p>
              </li>
            </ul>
            <div className="mt-10">
              <BuyLink>Começar a treinar</BuyLink>
              <p className="mt-3 text-sm text-muted">
                Melhor pouco por dia do que tudo de uma vez. O guia cabe na rotina.
              </p>
            </div>
          </div>
        </section>

        <section id="comprar" className="bg-navy text-cream">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:py-16">
            <div>
              <h2 className="font-display text-3xl font-semibold text-balance">
                O desafio 001 está esperando.
              </h2>
              <p className="mt-2 max-w-md text-pretty text-cream/80">
                Pegue o guia, abra o primeiro exercício e marque o seu tempo.
              </p>
            </div>
            <BuyLink>Quero meu PDF</BuyLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-cream">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NWL MindLab. Todos os direitos reservados.</p>
          <p>Mente Lógica: O Guia Definitivo</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper px-3 pt-3 pb-[calc(--spacing(3)+env(safe-area-inset-bottom))] md:hidden">
        <BuyLink fullWidth>Quero o guia agora</BuyLink>
      </div>
    </div>
  );
}
