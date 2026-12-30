import { useEffect } from "react";
import { createRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { SEO_DEFAUT, SITE } from "@/content/ia/commun";
import { routeTree } from "./routeTree.gen";

/**
 * Recharge la page, et non seulement la route : Chrome garde en mémoire un import() raté. Safari
 * garde, même après un rechargement, un fichier que le HTML demandait d'avance et qui a échoué :
 * le redemander ici le libère.
 */
async function retry() {
  const files = document.querySelectorAll<HTMLLinkElement>("link[rel=modulepreload]");
  const signal = AbortSignal.timeout(5000);
  await Promise.allSettled(Array.from(files, ({ href }) => fetch(href, { signal })));
  window.location.reload();
}

function DefaultErrorComponent({ error }: ErrorComponentProps) {
  // Le routeur type l'erreur en `unknown` : on n'affiche un message que s'il y en a un.
  const message = error instanceof Error ? error.message : "";

  // Le titre arrive avec les textes de la page. S'ils manquent, ce n'est pas une 404 pour autant.
  useEffect(() => {
    if (document.title === SEO_DEFAUT.title) document.title = SITE.name;
  }, []);

  return (
    <main className="lx-pagehead">
      <div className="lx-container">
        <p className="lx-label">Erreur</p>
        <h1 className="lx-h1 lx-pagehead-title">Quelque chose n'a pas fonctionné.</h1>
        <p className="lx-text lx-pagehead-sub">
          Rechargez la page. Si le problème persiste, écrivez à contact@lxstudio.ch.
        </p>
        {import.meta.env.DEV && message ? <pre className="lx-meta">{message}</pre> : null}
        <div className="lx-pagehead-actions">
          <button type="button" className="lx-btn" onClick={retry}>
            Réessayer
          </button>
          <a href="/" className="lx-link">
            Retour à l'accueil →
          </a>
        </div>
      </div>
    </main>
  );
}

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    // Sans cela, le défilement doux des ancres ferait traverser toute la nouvelle page.
    scrollRestorationBehavior: "instant",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent,
  });

  return router;
};
