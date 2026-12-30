import { createFileRoute } from "@tanstack/react-router";
import { ResourcesPage, resourcesHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/en/blocs";
import { ALL_RESOURCES } from "@/content/ia/en/ressources";
import { SHELL } from "@/content/ia/en/shell";

export const Route = createFileRoute("/en/resources/")({
  head: async () => {
    const [{ SHELL }, { ALL_RESOURCES }] = await Promise.all([
      import("@/content/ia/en/shell"),
      import("@/content/ia/en/ressources"),
    ]);
    return resourcesHead(SHELL, ALL_RESOURCES);
  },
  component: () => <ResourcesPage shell={SHELL} blocs={blocs} resources={ALL_RESOURCES} />,
});
