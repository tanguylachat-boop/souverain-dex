import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * L'ancienne page PME : l'accueil parle désormais aux PME, les deux pages se
 * faisaient concurrence. Redirection permanente (décision de Tanguy, 01.12.2026).
 */
export const Route = createFileRoute("/pme")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
