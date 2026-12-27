import { createRouter, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function DefaultErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  // Le routeur type l'erreur en `unknown` : on n'affiche un message que s'il y en a un.
  const message = error instanceof Error ? error.message : "";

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
          <button
            type="button"
            className="lx-btn"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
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
