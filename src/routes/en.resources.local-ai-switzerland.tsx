import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, resourceHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/en/blocs";
import { ALL_RESOURCES } from "@/content/ia/en/ressources";
import { ARTICLE } from "@/content/ia/en/ressources/local-ai-switzerland";
import { SHELL } from "@/content/ia/en/shell";

export const Route = createFileRoute("/en/resources/local-ai-switzerland")({
  head: async () =>
    resourceHead("en", (await import("@/content/ia/en/ressources/local-ai-switzerland")).ARTICLE),
  component: () => (
    <ResourcePage shell={SHELL} blocs={blocs} resources={ALL_RESOURCES} r={ARTICLE} />
  ),
});
