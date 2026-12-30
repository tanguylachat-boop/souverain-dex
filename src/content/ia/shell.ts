import type { ShellContent } from "./shape.ts";
import { FOOTER, NAV, SITE, TRUST, bookingHref } from "./site.ts";
import { UI } from "./ui.ts";

/** La coque des pages françaises. */
export const SHELL: ShellContent = {
  lang: "fr",
  site: { SITE, NAV, TRUST, FOOTER, bookingHref },
  ui: UI,
};
