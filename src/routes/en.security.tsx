import { createFileRoute } from "@tanstack/react-router";
import { SecuritePage, securiteHead } from "@/components/ia/pages";
import * as blocs from "@/content/ia/en/blocs";
import * as securite from "@/content/ia/en/securite";
import { SHELL } from "@/content/ia/en/shell";

export const Route = createFileRoute("/en/security")({
  head: async () => securiteHead("en", await import("@/content/ia/en/securite")),
  component: () => <SecuritePage shell={SHELL} blocs={blocs} securite={securite} />,
});
