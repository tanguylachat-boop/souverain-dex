import { createFileRoute } from "@tanstack/react-router";
import { SecuritePage, securiteHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/blocs";
import * as securite from "@/content/ia/securite";
import { SHELL } from "@/content/ia/shell";

export const Route = createFileRoute("/securite")({
  head: async () => securiteHead("fr", await import("@/content/ia/securite")),
  component: () => <SecuritePage shell={SHELL} blocs={blocs} securite={securite} />,
});
