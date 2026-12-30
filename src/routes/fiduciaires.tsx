import { createFileRoute } from "@tanstack/react-router";
import { MetierPage, metierHead } from "@/components/ia/MetierPage";
import * as blocs from "@/content/ia/blocs";
import { FIDUCIAIRES } from "@/content/ia/metiers/fiduciaires";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/fiduciaires")({
  head: async () => metierHead((await import("@/content/ia/metiers/fiduciaires")).FIDUCIAIRES),
  component: () => <MetierPage shell={SHELL} blocs={blocs} metier={FIDUCIAIRES} />,
});
