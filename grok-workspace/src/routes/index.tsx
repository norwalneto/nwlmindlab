import { createFileRoute, useLocation } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import markup from "@/components/english-markup.html?raw";
import { withEnglishAttribution } from "@/lib/english-markup";

export const Route = createFileRoute("/")({
  component: EnglishLanding,
  head: () => ({
    meta: [
      { title: "The Logic Puzzle Workbook | NWL MindLab" },
      { property: "og:title", content: "The Logic Puzzle Workbook | NWL MindLab" },
      { property: "og:description", content: "Try a real puzzle and see the worked explanation. Download English logic workbooks." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nwlmindlab.nwltecnologia.site/" },
      { property: "og:image", content: "https://nwlmindlab.nwltecnologia.site/mindlab-en/og-en.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "apple-mobile-web-app-title", content: "NWL MindLab" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black" },
      { name: "description", content: "Solve 200 to 1,000 English logic puzzles, then follow the reasoning in worked explanations. Downloadable digital workbooks in US Letter format." },
    ],
    links: [
      { rel: "canonical", href: "https://nwlmindlab.nwltecnologia.site/" },
      { rel: "alternate", hrefLang: "en-US", href: "https://nwlmindlab.nwltecnologia.site/" },
      { rel: "alternate", hrefLang: "pt-BR", href: "https://nwlmindlab.nwltecnologia.site/pt-br" },
      { rel: "stylesheet", href: "/mindlab-en/styles.css" },
    ],
  }),
});

function EnglishLanding() {
  const search = useLocation({ select: (location) => location.searchStr });
  const html = useMemo(() => withEnglishAttribution(markup, search), [search]);

  useEffect(() => {
    // Full document navigation between locales. Run one copy of the isolated
    // landing scripts after hydration, not before React has attached.
    const w = window as Window & {
      __nwlEnglishLandingLoaded?: boolean;
      NWL_BOOT?: { applyLinks?: () => void };
    };
    w.NWL_BOOT?.applyLinks?.();
    if (w.__nwlEnglishLandingLoaded) return;
    w.__nwlEnglishLandingLoaded = true;
    const load = (name: string) => new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/mindlab-en/" + name;
      script.onload = () => resolve();
      script.onerror = reject;
      document.body.appendChild(script);
    });
    void load("config.js").then(() => load("tracking.js")).then(() => load("script.js")).catch(() => {
      // Native checkout URLs remain available even if local enhancement fails.
    });
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
