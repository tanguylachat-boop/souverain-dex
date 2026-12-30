import { createFileRoute } from "@tanstack/react-router";
import { MetierPage, metierHead } from "@/components/ia/MetierPage";
import * as blocs from "@/content/ia/en/blocs";
import { PUBLIC_ADMINISTRATIONS } from "@/content/ia/en/metiers/public-administrations";
import { SHELL } from "@/content/ia/en/shell";

export const Route = createFileRoute("/en/public-administrations")({
  head: async () =>
    metierHead(
      (await import("@/content/ia/en/metiers/public-administrations")).PUBLIC_ADMINISTRATIONS,
    ),
  component: () => <MetierPage shell={SHELL} blocs={blocs} metier={PUBLIC_ADMINISTRATIONS} />,
});
