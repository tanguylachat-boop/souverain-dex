import { createFileRoute } from "@tanstack/react-router";
import { homeHead } from "@/components/ia/pages";
import { HomePage } from "@/components/ia/home/HomePage";

/** Page d'accueil en français. Le corps est dans components/ia/home, le contenu dans content/home.ts. */
export const Route = createFileRoute("/")({
  head: () => homeHead("fr"),
  component: HomePage,
});
