import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { WEBSITE, ORGANIZATION, FOUNDER, jsonLd } from "@/lib/seo";
import { IaPage } from "@/components/ia/Shell";
import { L, useContent } from "@/components/ia/lang";
import { langOf } from "@/content/ia/lang";
import { CONTENT } from "@/content/ia/bundle";
import { SEO } from "@/content/home";

/**
 * La coque racine. Seul ce qui vaut pour tout le site vit ici : la feuille
 * de style, la police, la mesure d'audience et le graphe de l'éditeur. Les
 * titres, descriptions et canoniques appartiennent à chaque route. La langue
 * de `<html>` suit le chemin : /en et ses pages sont en anglais.
 */

/**
 * Metricool (statistiques reliées aux réseaux sociaux). Le script officiel,
 * réécrit sans le reste pour Internet Explorer : il charge be.js en asynchrone,
 * qui envoie un pixel sans cookie avec l'adresse de la page, la page de
 * provenance et la taille de la fenêtre. Appelé une fois par page chargée,
 * comme le prévoit Metricool. Déclaré dans la politique de confidentialité.
 */
const METRICOOL_HASH = "ff6b33e3826776c75b4929da4db12b4e";
const METRICOOL_LOADER = `(function(){var s=document.createElement("script");s.src="https://tracker.metricool.com/resources/be.js";s.async=true;s.onload=function(){window.beTracker&&window.beTracker.t({hash:"${METRICOOL_HASH}"})};document.head.appendChild(s)})();`;

function NotFoundComponent() {
  const { ui, site } = useContent();
  return (
    <IaPage>
      <section className="lx-pagehead" aria-labelledby="nf-title">
        <div className="lx-container">
          <p className="lx-label">{ui.notFound.eyebrow}</p>
          <h1 id="nf-title" className="lx-h1 lx-pagehead-title">
            {ui.notFound.title}
          </h1>
          <p className="lx-text lx-pagehead-sub">{ui.notFound.text}</p>
          <ul className="lx-pagehead-links">
            <li>
              <L to={ui.paths.home} className="lx-link">
                {ui.breadcrumbHome} →
              </L>
            </li>
            {site.NAV.links.map((l) => (
              <li key={l.label}>
                <L to={l.to} hash={"hash" in l ? l.hash : undefined} className="lx-link">
                  {l.label} →
                </L>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </IaPage>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#050a24" },
      // Valeurs par défaut (page 404, erreur) : chaque route les remplace.
      { title: CONTENT.fr.ui.UI.notFound.seoTitle },
      { name: "description", content: SEO.description },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      // Les deux graisses des plus grands textes du premier écran : le titre
      // (serif 400) et le sous-titre (Inter 400). Les autres suivent la feuille.
      ...[
        "/fonts/source-serif-4-latin-400-normal.woff2",
        "/fonts/inter-latin-400-normal.woff2",
      ].map((href) => ({
        rel: "preload",
        as: "font",
        href,
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
    ],
    scripts: [
      // Dans <head>, avant le corps : les blocs révélés partent cachés sans
      // éclair de l'état final. Sans script (robots, scripting coupé), tout
      // reste visible.
      { children: "document.documentElement.classList.add('js')" },
      {
        src: "https://plausible.io/js/script.js",
        defer: true,
        "data-domain": "lxstudio.ch",
      },
      { children: METRICOOL_LOADER },
      jsonLd([WEBSITE, ORGANIZATION, FOUNDER]),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lang = langOf(pathname);
  return (
    <html lang={CONTENT[lang].ui.UI.htmlLang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
