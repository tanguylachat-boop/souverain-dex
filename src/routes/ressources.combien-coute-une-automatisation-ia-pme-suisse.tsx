import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, resourceHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/blocs";
import { ALL_RESOURCES } from "@/content/ia/ressources";
import { ARTICLE } from "@/content/ia/ressources/combien-coute-une-automatisation-ia-pme-suisse";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/ressources/combien-coute-une-automatisation-ia-pme-suisse")({
  head: async () =>
    resourceHead(
      "fr",
      (await import("@/content/ia/ressources/combien-coute-une-automatisation-ia-pme-suisse"))
        .ARTICLE,
    ),
  component: () => (
    <ResourcePage shell={SHELL} blocs={blocs} resources={ALL_RESOURCES} r={ARTICLE} />
  ),
});
