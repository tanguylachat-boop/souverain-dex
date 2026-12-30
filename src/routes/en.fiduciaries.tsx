import { createFileRoute } from "@tanstack/react-router";
import { MetierPage, metierHead } from "@/components/ia/MetierPage";
import * as blocs from "@/content/ia/en/blocs";
import { FIDUCIARIES } from "@/content/ia/en/metiers/fiduciaries";
import { SHELL } from "@/content/ia/en/shell";

export const Route = createFileRoute("/en/fiduciaries")({
  head: async () => metierHead((await import("@/content/ia/en/metiers/fiduciaries")).FIDUCIARIES),
  component: () => <MetierPage shell={SHELL} blocs={blocs} metier={FIDUCIARIES} />,
});
