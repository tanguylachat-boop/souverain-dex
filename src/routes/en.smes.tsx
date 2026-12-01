import { createFileRoute, redirect } from "@tanstack/react-router";

/** The former SMEs page, redirected with its French counterpart /pme (01.12.2026). */
export const Route = createFileRoute("/en/smes")({
  beforeLoad: () => {
    throw redirect({ to: "/en", statusCode: 301 });
  },
});
