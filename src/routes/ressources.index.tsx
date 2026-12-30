import { createFileRoute } from "@tanstack/react-router";
import { ResourcesPage, resourcesHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/blocs";
import { ALL_RESOURCES } from "@/content/ia/ressources";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/ressources/")({
  head: async () => {
    const [{ SHELL }, { ALL_RESOURCES }] = await Promise.all([
      import("@/content/ia/shell"),
      import("@/content/ia/ressources"),
    ]);
    return resourcesHead(SHELL, ALL_RESOURCES);
  },
  component: () => <ResourcesPage shell={SHELL} blocs={blocs} resources={ALL_RESOURCES} />,
});
