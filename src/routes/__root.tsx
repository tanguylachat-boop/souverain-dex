import {
  Outlet,
  createRootRoute,
  HeadContent,
  lazyRouteComponent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";

import "../styles.css";
import { WEBSITE, ORGANIZATION, FOUNDER, inLanguage, jsonLd } from "@/lib/seo";
import { SEO_DEFAUT } from "@/content/ia/commun";
import { langOf } from "@/content/ia/lang";

/**
 * La coque racine. Seul ce qui vaut pour tout le site vit ici : la feuille
 * de style, la police, la mesure d'audience et le graphe de l'éditeur. Les
 * titres, descriptions et canoniques appartiennent à chaque route. La langue
 * de `<html>` suit le chemin : /en et ses pages sont en anglais. Ce fichier est
 * dans le chunk principal : il n'importe aucun texte de page.
 */

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#050820" },
      // Valeurs par défaut (page 404, erreur) : chaque route les remplace.
      { title: SEO_DEFAUT.title },
      { name: "description", content: SEO_DEFAUT.description },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      // Les deux polices du premier écran : le titre (Bricolage) et le
      // sous-titre (Inter 400). Inter 500 suit la feuille.
      ...[
        "/fonts/bricolage-grotesque-latin-85-wght-normal.woff2",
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
      jsonLd([WEBSITE, ORGANIZATION, FOUNDER]),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: lazyRouteComponent(() => import("@/components/ia/NotFound"), "NotFound"),
});

function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <html lang={inLanguage(langOf(pathname))}>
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
