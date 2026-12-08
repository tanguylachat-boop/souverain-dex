import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * Les anciennes pages /automatisations-ia/… du site d'avant la refonte, que
 * Google connaît encore et voit en 404 (Search Console, 08.12.2026) :
 * redirection permanente vers l'accueil, qui présente les agents par service.
 */
export const Route = createFileRoute("/automatisations-ia/$")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
