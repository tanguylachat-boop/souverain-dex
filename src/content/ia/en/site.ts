/**
 * Shared by every page: contact details, navigation, footer, trust line.
 * English version of ../site.ts, same shape, guaranteed by ../shape.ts.
 *
 * Rules: neutral "you", international English with British spelling, no
 * dashes, no invented statistics. Translated from the French, nothing added.
 */
import { SITE as COMMUN } from "../commun.ts";
import type { SiteContent } from "../shape.ts";

/** Same contact details as the French site, from ../commun.ts; only these two are translated. */
export const SITE: SiteContent["SITE"] = {
  ...COMMUN,
  address: { ...COMMUN.address, country: "Switzerland" },
  vat: "Not subject to VAT (Art. 10 para. 2 let. a of the Swiss VAT Act)",
};

/** A booking link, or the page form when the link is missing: same function as the French module. */
export { bookingHref } from "../commun.ts";

export const NAV: SiteContent["NAV"] = {
  brand: "LX Studio",
  menuLabel: "Menu",
  closeLabel: "Close",
  /**
   * Links in the middle of the header. "Insights" is the new label of
   * /en/resources (the address does not change). The case studies link
   * comes with the English version of the new home page (phase 3).
   */
  links: [
    { to: "/en", hash: "methode", label: "Method" },
    { to: "/en/security", label: "Security" },
    { to: "/en/resources", label: "Insights" },
  ],
  /** The main header button: it opens the booking page (SITE.bookingHref). */
  cta: { label: "Book a diagnostic" },
};

/** Trust line under the buttons of the first screen. */
export const TRUST: SiteContent["TRUST"] = [
  "Installed on site",
  "Designed for the Swiss FADP",
  "Based in the Jura, active across French-speaking Switzerland",
];

export const FOOTER: SiteContent["FOOTER"] = {
  brand: "LX Studio",
  contactTitle: "Contact details",
  columns: [
    {
      title: "Regulated sectors",
      links: [
        { to: "/en/fiduciaries", label: "Fiduciaries" },
        { to: "/en/public-administrations", label: "Police and public administrations" },
      ],
    },
    {
      title: "Security and insights",
      links: [
        { to: "/en/security", label: "Security and compliance" },
        { to: "/en/security", hash: "dossier", label: "Security dossier (PDF)" },
        { to: "/en/resources", label: "Insights" },
      ],
    },
    {
      title: "Legal information",
      links: [
        { to: "/en/legal-notice", label: "Legal notice" },
        { to: "/en/privacy-policy", label: "Privacy policy" },
      ],
    },
  ],
  baseline: "LX Studio, Bassecourt, Jura. Agents hosted in Switzerland.",
  sister: {
    lead: "Also by LX Studio:",
    label: "LX Atelier, 3D property visualisation",
    href: "https://www.lxatelier.ch/",
  },
};

export const SEO_BASE: SiteContent["SEO_BASE"] = {
  siteName: "LX Studio",
  locale: "en_GB",
  keywords:
    "on-premise AI Switzerland, sovereign AI Switzerland, local AI for businesses, AI without cloud, Swiss data protection act AI, AI for fiduciaries Switzerland, AI Jura, AI Neuchâtel, AI Lausanne, AI Geneva",
};
