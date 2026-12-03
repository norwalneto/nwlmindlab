import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CEFmU8cq.js
var import_jsx_runtime = require_jsx_runtime();
function BuyLink({ className = "", children = "Comprar agora" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "#comprar",
		target: void 0,
		rel: void 0,
		onClick: (event) => {
			event.preventDefault();
		},
		className: `inline-flex h-12 items-center justify-center bg-orange px-6 font-display text-base font-semibold tracking-wide text-paper transition-colors duration-200 hover:bg-orange-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${className}`,
		children
	});
}
var includes = [
	{
		title: "100 desafios",
		text: "Uma sequência progressiva, do aquecimento ao modo mais difícil."
	},
	{
		title: "Gabarito comentado",
		text: "A resposta e o passo a passo ficam no final. Tente antes de olhar."
	},
	{
		title: "Quatro módulos",
		text: "Dedução, jogos cerebrais, lógica matemática e puzzles criativos."
	},
	{
		title: "Espaço para resolver",
		text: "Cada desafio tem linhas para premissas, cálculo e a sua resposta."
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-24 md:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-line bg-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-semibold tracking-widest text-navy",
						children: "NWL MINDLAB"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyLink, {
						className: "hidden md:inline-flex",
						children: "Quero o guia"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-cream",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-semibold tracking-widest text-orange",
								children: "DECODIFIQUE O IMPOSSÍVEL"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-display text-5xl font-semibold leading-none text-balance text-navy md:text-6xl",
								children: "Mente Lógica"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-display text-2xl font-medium text-ink",
								children: "O Guia Definitivo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-md text-lg leading-relaxed text-pretty text-muted",
								children: "100 desafios para treinar dedução, atenção e cálculo mental. Você resolve no próprio material e confere o gabarito comentado no final."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyLink, { children: "Quero o guia agora" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: "PDF digital. O acesso sai depois da confirmação do pagamento."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/covers/vol1.jpg",
								alt: "Capa de Mente Lógica: O Guia Definitivo, edição especial com 100 desafios",
								className: "w-44 border border-line shadow-md sm:w-56 md:w-72"
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-t border-line bg-paper",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5 py-14 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-semibold text-navy",
								children: "O que você leva"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 grid gap-8 sm:grid-cols-2",
								children: includes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-xl font-semibold text-navy",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 max-w-md leading-relaxed text-pretty text-muted",
									children: item.text
								})] }, item.title))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyLink, { children: "Garantir meu acesso" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted",
									children: "Um pagamento. O guia completo, em PDF."
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-t border-line bg-cream",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl px-5 py-14 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-semibold text-navy",
								children: "Três ritmos. Um hábito."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-8 grid gap-6 md:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-semibold text-navy",
										children: "1 minuto"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-pretty text-muted",
										children: "Aquecimento. Regra direta, leitura atenta, resposta rápida."
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-semibold text-navy",
										children: "2 minutos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-pretty text-muted",
										children: "Desafio. Cruze as premissas e organize o cálculo em duas etapas."
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-semibold text-navy",
										children: "3 minutos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-pretty text-muted",
										children: "Modo ultra. Desconfie da primeira intuição e teste a hipótese."
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyLink, { children: "Começar a treinar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted",
									children: "Melhor pouco por dia do que tudo de uma vez. O guia cabe na rotina."
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-navy text-cream",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-5xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:py-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-semibold text-balance",
							children: "O desafio 001 está esperando."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-md text-pretty text-cream/80",
							children: "Pegue o guia, abra o primeiro exercício e marque o seu tempo."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyLink, { children: "Quero meu PDF" })]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line bg-cream",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl flex-col gap-1 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 NWL MindLab. Todos os direitos reservados." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mente Lógica: O Guia Definitivo" })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 border-t border-line bg-paper p-3 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyLink, {
					className: "w-full",
					children: "Quero o guia agora"
				})
			})
		]
	});
}
//#endregion
export { Home as component };
