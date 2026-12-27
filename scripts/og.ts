/**
 * Images de partage (Open Graph, 1200 × 630), une par page et par langue,
 * rendues avec Chromium depuis le contenu du site. À relancer quand un titre
 * change :
 *
 *   npm run og
 *
 * Sortie : public/og/<nom>.jpg pour le français, public/og/en/<nom>.jpg pour
 * l'anglais. Même système que le site (version « Aube ») : la nuit et l'aube,
 * le X de verre, titre en Bricolage Grotesque, « LX Studio » en bas à gauche.
 * Le nom est celui que `ogImage()` attend (lib/seo.ts) :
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
      ? {
          name: "accueil",
          lang,
          title: HERO.title
            .flat()
            .map((part) => part.text)
            .join(" ")
            .replace(/\s+/g, " ")
            .replace(/ \./g, "."),
        }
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
  const size = card.title.length > 100 ? 58 : card.title.length > 72 ? 68 : 82;
  const kicker = card.kicker ? `<p class="k">${esc(card.kicker)}</p>` : "";
  // Sur l'accueil, « 10 » éclate et « 50 » s'éteint, comme sur la page.
  const title =
    card.name === "accueil"
      ? HERO.title
          .map((line) =>
            line
              .map((p) => (p.tone ? `<b class="${p.tone}">${esc(p.text)}</b>` : esc(p.text)))
              .join(""),
          )
          .join("<br>")
      : esc(card.title);
  return `<!doctype html><html lang="${HTML_LANG[card.lang]}"><head><meta charset="utf-8"><style>
@font-face{font-family:"Bricolage Grotesque";src:url("../fonts/bricolage-grotesque-latin-85-wght-normal.woff2") format("woff2");font-weight:500 800}
@font-face{font-family:"Inter";src:url("../fonts/inter-latin-500-normal.woff2") format("woff2");font-weight:500}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{color:#fff;font-family:"Inter",sans-serif;background:radial-gradient(62% 76% at 4% -20%,#ffe0cb 0,rgb(255 128 82 / .9) 34%,transparent 100%),radial-gradient(112% 118% at 46% -42%,#f0402a 0,#c01c3f 36%,#6a1663 58%,rgb(42 23 120 / .7) 76%,transparent 100%),#050820}
.x{position:absolute;right:-26px;top:92px;width:400px}
.in{position:absolute;inset:0;padding:64px 72px 56px;display:flex;flex-direction:column;justify-content:space-between}
.k{width:fit-content;font-size:20px;font-weight:500;line-height:1.2;padding:9px 20px;border:2px solid #fff;border-radius:99px;margin-bottom:26px}
h1{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:${card.name === "accueil" ? 124 : size}px;line-height:${card.name === "accueil" ? 0.93 : 0.98};letter-spacing:-.03em;max-width:${card.name === "accueil" ? 1000 : 860}px;text-wrap:balance}
h1 b{font-weight:800}.vif{color:#ff5a36}.eteint{opacity:.42}
.brand{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:44px;line-height:1;letter-spacing:-.03em}.brand i{font-style:normal;color:#ff5a36}
</style></head><body><img class="x" src="../visuels/objets/verre-x.webp" alt=""><div class="in">
<div>${kicker}<h1>${title}</h1></div>
<p class="brand">L<i>X</i> Studio</p>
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
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode()));
  });
  await page.screenshot({ path: resolve(out, `${card.name}.jpg`), type: "jpeg", quality: 84 });
  console.log("og:", card.name);
}
rmSync(tmp);
await browser.close();
