import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, resourceHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/blocs";
import { ALL_RESOURCES } from "@/content/ia/ressources";
import { ARTICLE } from "@/content/ia/ressources/ou-vivent-vos-donnees-quand-vous-utilisez-lia";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/ressources/ou-vivent-vos-donnees-quand-vous-utilisez-lia")({
  head: async () =>
    resourceHead(
      "fr",
      (await import("@/content/ia/ressources/ou-vivent-vos-donnees-quand-vous-utilisez-lia"))
        .ARTICLE,
    ),
  component: () => (
    <ResourcePage shell={SHELL} blocs={blocs} resources={ALL_RESOURCES} r={ARTICLE} />
  ),
});
