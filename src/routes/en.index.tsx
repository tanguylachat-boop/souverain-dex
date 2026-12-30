import { createFileRoute } from "@tanstack/react-router";
import { HomePage, homeHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/en/blocs";
import * as home from "@/content/ia/en/home";
import { ALL_RESOURCES } from "@/content/ia/en/ressources";
import { SHELL } from "@/content/ia/en/shell";

/** English home page, at /en. */
export const Route = createFileRoute("/en/")({
  head: async () => homeHead("en", await import("@/content/ia/en/home")),
  component: () => <HomePage shell={SHELL} blocs={blocs} home={home} resources={ALL_RESOURCES} />,
});
