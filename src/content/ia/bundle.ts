/**
 * Le contenu des deux langues, pour les scripts seulement (og, dossier:pdf,
 * sitemap) : Node charge ce fichier directement, sans bundler, d'où l'extension
 * .ts de tous les imports de `content/`. Une page ne l'importe jamais : elle
 * importe ses propres textes, sinon chaque visiteur téléchargerait ceux de tout
 * le site (`npm run verif` le contrôle).
 */
import type { Lang } from "./lang.ts";
import type {
  HomeContent,
  MetiersContent,
  RessourcesContent,
  SecuriteContent,
  SiteContent,
  UiContent,
} from "./shape.ts";
import * as frSite from "./site.ts";
import * as frHome from "./home.ts";
import * as frSecurite from "./securite.ts";
import * as frMetiers from "./metiers.ts";
import * as frRessources from "./ressources.ts";
import * as frUi from "./ui.ts";
import * as enSite from "./en/site.ts";
import * as enHome from "./en/home.ts";
import * as enSecurite from "./en/securite.ts";
import * as enMetiers from "./en/metiers.ts";
import * as enRessources from "./en/ressources.ts";
import * as enUi from "./en/ui.ts";

type Content = {
  site: SiteContent;
  home: HomeContent;
  securite: SecuriteContent;
  metiers: MetiersContent;
  ressources: RessourcesContent;
  ui: UiContent;
};

export const CONTENT: Record<Lang, Content> = {
  fr: {
    site: frSite,
    home: frHome,
    securite: frSecurite,
    metiers: frMetiers,
    ressources: frRessources,
    ui: frUi,
  },
  en: {
    site: enSite,
    home: enHome,
    securite: enSecurite,
    metiers: enMetiers,
    ressources: enRessources,
    ui: enUi,
  },
};
