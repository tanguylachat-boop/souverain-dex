import { createFileRoute } from "@tanstack/react-router";
import { MetierPage, metierHead } from "@/components/ia/MetierPage";
import * as blocs from "@/content/ia/blocs";
import { ADMINISTRATIONS } from "@/content/ia/metiers/administrations";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/administrations")({
  head: async () =>
    metierHead((await import("@/content/ia/metiers/administrations")).ADMINISTRATIONS),
  component: () => <MetierPage shell={SHELL} blocs={blocs} metier={ADMINISTRATIONS} />,
});
