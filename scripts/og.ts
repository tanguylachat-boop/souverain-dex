/**
 * Images de partage (Open Graph, 1200 × 630), une par page et par langue,
 * rendues avec Chromium depuis le contenu du site. À relancer quand un titre
 * change :
 *
 *   npm run og
 *
 * Sortie : public/og/<nom>.jpg pour le français, public/og/en/<nom>.jpg pour
 * l'anglais. Même système que le site (brief de refonte 2027) : fond encre,
 * titre en Source Serif 4 couleur papier, « LX Studio » en bas à gauche, ni
 * dégradé ni ombre. Le nom est celui que `ogImage()` attend (lib/seo.ts) :
 * accueil, fiduciaires, administrations, pme, securite, ressources, puis le
 * slug de chaque article ; en anglais home, fiduciaries, public-administrations,
 * smes, security, resources, puis les slugs anglais.
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { CONTENT } from "../src/content/ia/bundle.ts";
import { HERO } from "../src/content/home.ts";
import type { Lang } from "../src/content/ia/lang.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "public/og");
mkdirSync(resolve(out, "en"), { recursive: true });

/** Une carte : le titre de la page, son étiquette (sauf l'accueil français, titre seul). */
type Card = { name: string; lang: Lang; kicker?: string; title: string };

const HTML_LANG: Record<Lang, string> = { fr: "fr-CH", en: "en" };

const cards: Card[] = [];
for (const lang of ["fr", "en"] as const) {
  const c = CONTENT[lang];
  const ui = c.ui.UI;
  const dir = lang === "en" ? "en/" : "";
  // L'accueil français vient de content/home.ts (nouvelle page) ; l'anglais
  // garde son contenu jusqu'à sa traduction (phase 3).
  cards.push(
    lang === "fr"
      ? { name: "accueil", lang, title: HERO.title }
      : { name: `${dir}home`, lang, kicker: c.home.HERO.eyebrow, title: c.home.HERO.title },
  );
  cards.push(
    ...c.metiers.METIERS.map((m) => ({
      name: `${dir}${m.slug}`,
      lang,
      kicker: m.hero.eyebrow,
      title: m.hero.title,
    })),
  );
  cards.push({
    name: `${dir}${lang === "en" ? "security" : "securite"}`,
    lang,
    kicker: c.securite.SECURITE_HERO.eyebrow,
    title: c.securite.SECURITE_HERO.title,
  });
  cards.push({
    name: `${dir}${lang === "en" ? "resources" : "ressources"}`,
    lang,
    kicker: ui.resources.eyebrow,
    title: ui.resources.title,
  });
  cards.push(
    ...c.ressources.ALL_RESOURCES.map((r) => ({
      name: `${dir}${r.slug}`,
      lang,
      kicker: r.tag,
      title: r.title,
    })),
  );
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function html(card: Card) {
  const size = card.title.length > 100 ? 52 : card.title.length > 72 ? 60 : 72;
  const kicker = card.kicker ? `<p class="k">${esc(card.kicker)}</p>` : "";
  return `<!doctype html><html lang="${HTML_LANG[card.lang]}"><head><meta charset="utf-8"><style>
@font-face{font-family:"Source Serif 4";src:url("../fonts/source-serif-4-latin-400-normal.woff2") format("woff2");font-weight:400}
@font-face{font-family:"Source Serif 4";src:url("../fonts/source-serif-4-latin-600-normal.woff2") format("woff2");font-weight:600}
@font-face{font-family:"Inter";src:url("../fonts/inter-latin-500-normal.woff2") format("woff2");font-weight:500}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:#050a24;color:#f6f4ef;font-family:"Inter",sans-serif}
.in{position:absolute;inset:0;padding:72px 80px 64px;display:flex;flex-direction:column;justify-content:space-between}
.k{font-size:17px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;margin-bottom:28px}
h1{font-family:"Source Serif 4",serif;font-weight:400;font-size:${size}px;line-height:1.05;letter-spacing:-.02em;max-width:23ch;text-wrap:balance}
.brand{font-family:"Source Serif 4",serif;font-weight:600;font-size:30px;line-height:1}
</style></head><body><div class="in">
<div>${kicker}<h1>${esc(card.title)}</h1></div>
<p class="brand">LX Studio</p>
</div></body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
const tmp = resolve(out, "_render.html");
for (const card of cards) {
  writeFileSync(tmp, html(card));
  await page.goto(`file://${tmp}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(out, `${card.name}.jpg`), type: "jpeg", quality: 84 });
  console.log("og:", card.name);
}
rmSync(tmp);
await browser.close();
