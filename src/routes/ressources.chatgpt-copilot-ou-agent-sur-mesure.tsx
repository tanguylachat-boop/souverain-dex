import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, resourceHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/blocs";
import { ALL_RESOURCES } from "@/content/ia/ressources";
import { ARTICLE } from "@/content/ia/ressources/chatgpt-copilot-ou-agent-sur-mesure";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/ressources/chatgpt-copilot-ou-agent-sur-mesure")({
  head: async () =>
    resourceHead(
      "fr",
      (await import("@/content/ia/ressources/chatgpt-copilot-ou-agent-sur-mesure")).ARTICLE,
    ),
  component: () => (
    <ResourcePage shell={SHELL} blocs={blocs} resources={ALL_RESOURCES} r={ARTICLE} />
  ),
});
