import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/ia/home/HomePage";
import { accueilHead } from "@/components/ia/home/head";

/** Page d'accueil en français. Le corps est dans components/ia/home, le contenu dans content/home.ts. */
export const Route = createFileRoute("/")({
  head: async () => accueilHead(await import("@/content/home")),
  component: HomePage,
});
