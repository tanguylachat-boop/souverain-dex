import type { ShellContent } from "../shape.ts";
import { FOOTER, NAV, SITE, TRUST, bookingHref } from "./site.ts";
import { UI } from "./ui.ts";

/** The shell of the English pages. */
export const SHELL: ShellContent = {
  lang: "en",
  site: { SITE, NAV, TRUST, FOOTER, bookingHref },
  ui: UI,
};
