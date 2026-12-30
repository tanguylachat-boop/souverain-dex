/**
 * La recette du site, contre le build servi en local :
 *
 *   npm run build && npx wrangler dev --port 4173   # dans un autre terminal
 *   npm run verif                                   # Chromium
 *   npm run verif:webkit                            # WebKit, le moteur de Safari
 *
 * L'accueil sur quatre écrans, dont la vraie hauteur visible de Safari sur
 * iPhone : une capture par bloc, la journée qui avance, les cartes empilées
 * entières au-dessus de la barre, le menu au clavier, les questions. Puis les
 * pages intérieures, le passage d'une page à l'autre, le téléphone à
 * l'horizontale, la tablette tournée menu ouvert, le mouvement réduit, la page
 * sans script, une coupure réseau, les redirections, la 404 et les fichiers publics. Partout : un
 * seul H1, aucun débordement, aucune erreur, aucun bloc resté caché, des images décrites. Et chaque
 * page ne télécharge que ses propres textes, dans sa langue (docs/i18n.md, « Poids »).
 *
 * Captures dans verif/captures/<moteur>/. Sortie 1 si un contrôle échoue.
 */
import { mkdirSync, rmSync } from "node:fs";
import * as playwright from "playwright";
import { HERO } from "../src/content/home.ts";
import { CONTENT } from "../src/content/ia/bundle.ts";
import { SEO_DEFAUT } from "../src/content/ia/commun.ts";

const BASE = (process.env.BASE_URL ?? "http://localhost:4173").replace(/\/$/, "");
const ENGINE = process.env.ENGINE ?? "chromium";
const OUT = `${process.env.OUT_DIR ?? "./verif/captures"}/${ENGINE}`;
const PARALLEL = 5;

const phone = (width, height) => ({
  viewport: { width, height },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const SCREENS = {
  petit: phone(360, 640),
  iphone: phone(390, 664),
  tablette: phone(820, 1180),
  bureau: { viewport: { width: 1440, height: 900 } },
};
const BLOCKS = [
  ".lx-hero",
  "#devenir",
  "#engagement",
  "#etudes-de-cas",
  "#methode",
  "#securite",
  "#fondateur",
  "#faq",
  "#diagnostic",
  ".lx-footer",
];
const INNER = [
  "/fiduciaires",
  "/administrations",
  "/securite",
  "/ressources",
  "/ressources/ia-locale-entreprise-suisse",
  "/mentions-legales",
  "/politique-de-confidentialite",
  "/en",
  "/en/fiduciaries",
  "/en/public-administrations",
  "/en/security",
  "/en/resources",
  "/en/resources/accounting-firm-automate-bookkeeping-ai",
  "/en/legal-notice",
  "/en/privacy-policy",
];
const REDIRECTS = {
  "/pme": "/",
  "/en/smes": "/en",
  "/fiduciaire": "/fiduciaires",
  "/mentia": "/",
  "/athlit": "/",
  "/blog": "/ressources",
  "/blog/plateforme-automatisation-ou-code": "/ressources/plateforme-automatisation-ou-code",
};
const FILES = [
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/dossier-securite-lx-studio.pdf",
  "/og/accueil.jpg",
  "/visuels/objets/verre-x-400.webp",
];

/**
 * Un texte de chaque fichier de contenu et les pages qui le téléchargent : le tableau de
 * docs/i18n.md. Le texte des pages légales, écrit dans leur route, n'y est pas.
 */
const TEXTS = [];
const PAGES = [];
/** Le premier paragraphe de chaque article, que sa page n'écrit qu'une fois. */
const BODIES = {};
for (const [lang, { site, ui, metiers, securite, ressources }] of Object.entries(CONTENT)) {
  const { paths, resourcePath, notFound } = ui.UI;
  const cards = ressources.ALL_RESOURCES;
  // L'accueil anglais est encore fait comme une page intérieure, avec une liste d'articles.
  const home = lang === "en" ? [paths.home] : [];
  const lists = [...home, paths.ressources, ...cards.map(({ slug }) => resourcePath(slug))];
  const inner = [...lists, paths.fiduciaires, paths.administrations, paths.securite];
  const all = [...new Set([...Object.values(paths), ...inner])];
  PAGES.push(...all);
  TEXTS.push(
    [notFound.text, all],
    [site.FOOTER.baseline, all],
    [securite.SECURITE_DOSSIER.text, inner],
    [cards[0].summary, lists],
    [(lang === "fr" ? HERO : CONTENT.en.home.HERO).sub, [paths.home]],
    [securite.SECURITE_HERO.sub, [paths.securite]],
    ...metiers.METIERS.map((metier) => [metier.hero.sub, [metier.path]]),
  );
  for (const { slug } of cards) {
    const dir = `../src/content/ia/${lang === "fr" ? "" : "en/"}ressources`;
    const { ARTICLE } = await import(`${dir}/${slug}.ts`);
    TEXTS.push([ARTICLE.answer, [resourcePath(slug)]]);
    BODIES[resourcePath(slug)] = ARTICLE.blocks.find((block) => block.kind === "p").text;
  }
}
const NOT_FOUND = {
  "/inconnu": "fr",
  "/ressources/inconnu": "fr",
  "/fiduciaires/inconnu": "fr",
  "/en/unknown": "en",
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const problems = [];
const notes = [];
const check = (where, ok, what) => {
  if (!ok) problems.push(`${where} : ${what}`);
};
const browser = await playwright[ENGINE].launch(
  ENGINE === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu"] } : {},
);

/**
 * Ouvre une page dans son propre contexte, relève ses erreurs et la referme. `act` reçoit la
 * page et les fichiers JavaScript qu'elle a demandés au site.
 */
async function visit(where, options, path, act, status = 200) {
  const context = await browser.newContext({ locale: "fr-CH", ...options });
  const page = await context.newPage();
  const scripts = [];
  page.on("response", (r) => r.url().startsWith(`${BASE}/assets/`) && scripts.push(r));
  page.on("pageerror", (error) => problems.push(`${where} : ${String(error).slice(0, 160)}`));
  page.on("console", (message) => {
    // Le navigateur signale lui-même la page 404 attendue.
    if (message.type() !== "error") return;
    if (status === 404 && message.location().url === BASE + path) return;
    problems.push(`${where} : ${message.text().slice(0, 160)}`);
  });
  try {
    const response = await page.goto(BASE + path, { waitUntil: "load" });
    check(where, response?.status() === status, `statut ${response?.status()}`);
    await page.waitForTimeout(700);
    await act(page, scripts);
  } catch (error) {
    problems.push(`${where} : ${String(error).slice(0, 200)}`);
  }
  await context.close();
}

const scrollTo = (page, top) =>
  page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);

/** Amène un bloc sous l'en-tête, comme le ferait une ancre. */
async function show(page, selector) {
  const top = await page.evaluate((s) => {
    const header = document.querySelector(".lx-header").offsetHeight;
    return document.querySelector(s).getBoundingClientRect().top + window.scrollY - header;
  }, selector);
  await scrollTo(page, Math.max(0, top));
  await page.waitForTimeout(650);
}

/** Descend toute la page d'écran en écran, pour que chaque bloc ait eu l'occasion d'apparaître. */
async function walk(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
      window.scrollTo({ top: y, behavior: "instant" });
      // Deux images dessinées à chaque arrêt : l'apparition se déclenche même sur une machine chargée.
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      await new Promise((done) => setTimeout(done, 30));
    }
  });
  await page.waitForTimeout(900);
}

/** Le plus long morceau d'une phrase écrit tel quel dans un fichier JavaScript et dans le HTML. */
const plain = (text) => {
  const parts = text.split(/[^\p{L}\p{N} ,.()-]/u).map((part) => part.trim());
  return parts.sort((a, b) => b.length - a.length)[0];
};

/** La page télécharge les textes qui lui sont destinés, et aucun autre. */
async function onlyOwnText(path, scripts) {
  const code = (await Promise.all(scripts.map((r) => r.text()))).join("\n");
  for (const [text, pages] of TEXTS) {
    const loaded = code.includes(plain(text));
    const what = `« ${text.slice(0, 60)}... » ${loaded ? "" : "non "}téléchargé`;
    check(path, loaded === pages.includes(path), what);
  }
}

/** Ce qui doit être vrai sur toutes les pages. */
async function common(where, page) {
  const seen = await page.evaluate(() => {
    const images = [...document.querySelectorAll("img")];
    return {
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      h1: document.querySelectorAll("h1").length,
      undescribed: images.filter((i) => !i.hasAttribute("alt") || !i.getAttribute("width")).length,
      broken: images.filter((i) => i.complete && i.currentSrc && !i.naturalWidth).length,
      hidden: [...document.querySelectorAll("main [data-rv]")].filter(
        (e) => e.checkVisibility() && getComputedStyle(e).opacity === "0",
      ).length,
    };
  });
  check(where, seen.overflow <= 0, `déborde de ${seen.overflow}px`);
  check(where, seen.h1 === 1, `${seen.h1} H1`);
  check(where, seen.undescribed === 0, `${seen.undescribed} image(s) sans alt ou sans taille`);
  check(where, seen.broken === 0, `${seen.broken} image(s) cassée(s)`);
  check(where, seen.hidden === 0, `${seen.hidden} bloc(s) resté(s) caché(s)`);
}

/** Amène la page au milieu d'une heure de la journée, puis dit ce qui cloche (ou rien). */
async function hour(page, k) {
  const top = await page.evaluate((k) => {
    const box = document.querySelector("#journee").getBoundingClientRect();
    return box.top + window.scrollY + (box.height - window.innerHeight) * ((k + 0.5) / 5);
  }, k);
  await scrollTo(page, top);
  await page.waitForTimeout(k === 0 ? 1200 : 900);
  return page.evaluate((k) => {
    const steps = [...document.querySelectorAll(".lx-jour-etape")];
    const active = steps.findIndex((e) => e.matches(".is-on"));
    if (active !== k) return `étape ${active + 1} au lieu de ${k + 1}`;
    const step = steps[k].getBoundingClientRect();
    const bars = document.querySelector(".lx-jour-barres").getBoundingClientRect();
    if (step.top < document.querySelector(".lx-header").offsetHeight) return "sous l'en-tête";
    if (step.bottom > window.innerHeight) return "coupée en bas";
    if (step.top < bars.bottom && step.bottom > bars.top) return "traversée par les barres";
    return "";
  }, k);
}

async function home(name, page) {
  const mobile = SCREENS[name].viewport.width < 768;
  const shot = (file) => page.screenshot({ path: `${OUT}/${name}-${file}.png` });

  // La journée : chaque heure a son tour.
  for (let k = 0; k < 5; k++) {
    const problem = await hour(page, k);
    check(name, problem === "", `journée, étape ${k + 1} : ${problem}`);
    await shot(`journee-${k + 1}`);
  }

  for (const [i, selector] of BLOCKS.entries()) {
    await show(page, selector);
    await shot(`${String(i + 1).padStart(2, "0")}-${selector.replace(/^[#.](lx-)?/, "")}`);
    if (!mobile) continue;
    const bar = await page.evaluate(() => document.querySelector(".lx-barre.is-on") !== null);
    if (selector === "#etudes-de-cas") check(name, bar, "barre d'action absente");
    if (selector === "#diagnostic") check(name, !bar, "barre d'action par-dessus l'appel final");
  }

  if (mobile) {
    const short = await page.evaluate(() => {
      const free = window.innerHeight - document.querySelector(".lx-barre").offsetHeight - 12;
      return [...document.querySelectorAll(".lx-dev-carte")].filter((card) => {
        const style = getComputedStyle(card);
        return style.position === "sticky" && parseFloat(style.top) + card.offsetHeight > free;
      }).length;
    });
    check(name, short === 0, `${short} carte(s) coupée(s) par la barre`);
  }

  const alive = await page.evaluate(() => document.querySelectorAll(".lx-verre.is-vivant").length);
  notes.push(`${name} : ${alive} objet(s) en verre en mouvement`);

  // Le menu, au clavier.
  if (SCREENS[name].viewport.width < 1024) {
    await scrollTo(page, 0);
    await page.click(".lx-menu-toggle");
    await page.waitForTimeout(500);
    await shot("menu");
    const inside = await page.evaluate(() =>
      document.querySelector("#lx-menu").contains(document.activeElement),
    );
    check(name, inside, "menu ouvert sans focus à l'intérieur");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    const back = await page.evaluate(
      () =>
        document.querySelector("#lx-menu").hidden &&
        document.activeElement?.getAttribute("aria-controls") === "lx-menu",
    );
    check(name, back, "Échap ne referme pas le menu ou perd le focus");
  }

  // Une question s'ouvre, le système complet aussi.
  await page.click(".lx-faq-item:nth-child(2) > summary");
  await page.click(".lx-capot > summary");
  await page.waitForTimeout(900);
  const open = await page.evaluate(
    () =>
      document.querySelector(".lx-faq-item:nth-child(2)").open &&
      document.querySelector(".lx-capot").open,
  );
  check(name, open, "une question ou le système complet ne s'ouvre pas");
  await show(page, ".lx-capot");
  await shot("systeme");
  await walk(page);
  await common(name, page);
}

const jobs = [
  ...Object.entries(SCREENS).map(
    ([name, options]) =>
      () =>
        visit(name, options, "/", (page) => home(name, page)),
  ),
  ...INNER.flatMap((path) =>
    ["iphone", "bureau"].map((screen) => () => {
      const where = `${screen} ${path}`;
      return visit(where, SCREENS[screen], path, async (page) => {
        await page.screenshot({ path: `${OUT}/${screen}${path.replaceAll("/", "-")}.png` });
        await walk(page);
        await common(where, page);
      });
    }),
  ),
  // Téléphones à l'horizontale, barre du navigateur comprise.
  ...[
    [734, 343],
    [900, 375],
    [1040, 480],
  ].map(([width, height]) => () => {
    const where = `horizontal ${width}×${height}`;
    return visit(where, phone(width, height), "/", async (page) => {
      for (let k = 0; k < 5; k++) {
        const problem = await hour(page, k);
        check(where, problem === "", `journée, étape ${k + 1} : ${problem}`);
        if (k === 2) await page.screenshot({ path: `${OUT}/horizontal-${width}.png` });
      }
    });
  }),
  // D'une page à l'autre : on arrive en haut tout de suite, et le retour relance l'accueil.
  () =>
    visit("navigation", SCREENS.iphone, "/", async (page) => {
      await page.waitForTimeout(1500);
      await walk(page);
      await page.click(".lx-footer a[href='/fiduciaires']");
      await page.waitForSelector("#page-title");
      await page.waitForTimeout(150);
      const y = await page.evaluate(() => Math.round(window.scrollY));
      check("navigation", y === 0, `la nouvelle page s'ouvre à ${y}px du haut`);
      const title = await page.title();
      check("navigation", title === CONTENT.fr.metiers.METIERS[0].seo.title, `titre « ${title} »`);
      for (let visits = 0; visits < 3; visits++) {
        await page.click(".lx-brand");
        await page.waitForSelector("#journee");
        await page.waitForTimeout(1200);
        const problem = await hour(page, 3);
        check("navigation", problem === "", `retour à l'accueil, journée : ${problem}`);
        await page.goBack();
        await page.waitForSelector("#page-title");
      }
    }),
  // Le sélecteur de langue change toute la page : textes, titre, langue du document. Tant que la
  // nouvelle page charge, il pointe toujours vers elle : un second clic n'annule pas le premier.
  () =>
    visit("langue", SCREENS.bureau, "/fiduciaires", async (page) => {
      const { site, metiers } = CONTENT.en;
      await page.route("**/assets/**", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 400));
        await route.continue();
      });
      await page.click(".lx-lang");
      await page.waitForTimeout(150);
      const href = await page.getAttribute(".lx-lang", "href");
      check("langue", href === "/en/fiduciaries", `pendant le chargement, vers ${href}`);
      await page.waitForFunction(() => document.documentElement.lang === "en");
      await page.waitForFunction(
        (h1) => document.querySelector("h1").textContent === h1,
        metiers.METIERS[0].hero.title,
      );
      const seen = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        nav: document.querySelector(".lx-nav a").textContent,
      }));
      const title = await page.title();
      check("langue", seen.lang === "en", `<html lang="${seen.lang}">`);
      check("langue", seen.nav === site.NAV.links[0].label, `menu « ${seen.nav} »`);
      check("langue", title === metiers.METIERS[0].seo.title, `titre « ${title} »`);
    }),
  ...PAGES.map(
    (path) => () =>
      visit(path, SCREENS.bureau, path, async (page, scripts) => {
        await onlyOwnText(path, scripts);
        const canonical = await page.getAttribute("link[rel=canonical]", "href");
        check(path, new URL(canonical).pathname === path, `canonique ${canonical}`);
        if (!BODIES[path]) return;
        const html = await (await page.request.get(BASE + path)).text();
        const times = html.split(plain(BODIES[path])).length - 1;
        check(path, times === 1, `texte de l'article écrit ${times} fois dans le HTML`);
      }),
  ),
  // Le réseau tombe au moment d'un clic, puis revient : un appui suffit à retrouver la page, deux si
  // le rechargement perd encore un fichier. Hors ligne, Chromium remplace l'écran d'erreur du site par
  // le sien : on recharge.
  ...[1, 2].map((presses) => () => {
    const where = `coupure, ${presses} appui(s)`;
    return visit(where, SCREENS.iphone, "/ressources", async (page) => {
      const [{ slug, title }] = CONTENT.fr.ressources.ALL_RESOURCES;
      // Les erreurs de réseau sont attendues ici.
      page.removeAllListeners("console").removeAllListeners("pageerror");
      await page.context().setOffline(true);
      await page.click(`a[href="/ressources/${slug}"]`);
      await page.waitForTimeout(1000);
      await page.context().setOffline(false);
      if (presses === 2) await page.route(`**/assets/${slug}-*`, (r) => r.abort(), { times: 1 });
      const retry = page.getByRole("button", { name: "Réessayer" });
      for (let i = 0; i < presses; i++) {
        if (await retry.count()) {
          const shown = await page.title();
          check(where, shown !== SEO_DEFAUT.title, `titre « ${shown} »`);
          await retry.click();
        } else await page.reload();
        await page.waitForTimeout(1500);
      }
      const h1 = (await page.textContent("h1")).replaceAll("\u00a0", " ");
      check(where, h1 === title, `« ${h1} »`);
      await page.click(".lx-menu-toggle", { timeout: 3000 });
      check(where, await page.isVisible("#lx-menu"), "la page est revenue, mais sans vie");
    });
  }),
  // La 404 charge ses textes à part : dans la langue du chemin, et vivante (le menu s'ouvre).
  ...Object.entries(NOT_FOUND).map(([path, lang]) => () => {
    const act = async (page) => {
      const title = await page.textContent("h1");
      check(path, title === CONTENT[lang].ui.UI.notFound.title, `H1 « ${title} »`);
      const shown = await page.title();
      check(path, shown === SEO_DEFAUT.title, `titre « ${shown} »`);
      await page.click(".lx-menu-toggle");
      check(path, await page.isVisible("#lx-menu"), "le menu ne s'ouvre pas");
    };
    return visit(path, SCREENS.iphone, path, act, 404);
  }),
  () =>
    visit("articles", SCREENS.iphone, "/ressources/ia-locale-entreprise-suisse", async (page) => {
      const title = await page.textContent("h1");
      await page.click("#suite a[href^='/ressources/']");
      await page.waitForFunction((t) => document.querySelector("h1").textContent !== t, title);
      await walk(page);
      await common("articles", page);
    }),
  () =>
    visit("tablette tournée", SCREENS.tablette, "/", async (page) => {
      await page.click(".lx-menu-toggle");
      await page.waitForTimeout(300);
      await page.setViewportSize({ width: 1180, height: 820 });
      await page.waitForTimeout(300);
      const locked = await page.evaluate(() =>
        document.documentElement.classList.contains("lx-menu-open"),
      );
      check("tablette tournée", !locked, "la page reste bloquée, menu ouvert");
    }),
  () =>
    visit("mouvement réduit", { ...SCREENS.iphone, reducedMotion: "reduce" }, "/", async (page) => {
      await page.waitForTimeout(2500);
      const moving = await page.evaluate(() => ({
        glass: document.querySelectorAll(".is-vivant").length,
        loops: document
          .getAnimations()
          .filter((a) => a.effect?.getTiming().iterations === Infinity && a.playState === "running")
          .length,
        hidden: [...document.querySelectorAll("main [data-rv]")].filter(
          (e) => e.checkVisibility() && getComputedStyle(e).opacity === "0",
        ).length,
      }));
      check("mouvement réduit", moving.glass === 0, `${moving.glass} objet(s) en mouvement`);
      check("mouvement réduit", moving.loops === 0, `${moving.loops} animation(s) en boucle`);
      check("mouvement réduit", moving.hidden === 0, `${moving.hidden} bloc(s) caché(s)`);
    }),
  () =>
    visit("sans script", { ...SCREENS.iphone, javaScriptEnabled: false }, "/", async (page) => {
      const texts = page.locator(".lx-jour-etape, main [data-rv], .lx-dev-carte, .lx-hero-ligne");
      const count = await texts.count();
      const hidden = await texts.evaluateAll(
        (all) =>
          all.filter((e) => e.checkVisibility() && getComputedStyle(e).opacity === "0").length,
      );
      check("sans script", count > 20, `${count} blocs trouvés seulement`);
      check("sans script", hidden === 0, `${hidden} bloc(s) caché(s)`);
      await page.screenshot({ path: `${OUT}/sans-script.png`, fullPage: true, scale: "css" });
    }),
  async () => {
    const context = await browser.newContext();
    const get = (path) => context.request.get(BASE + path, { maxRedirects: 0 });
    await Promise.all([
      ...Object.entries(REDIRECTS).map(async ([from, to]) => {
        const response = await get(from);
        const target = new URL(response.headers().location ?? "/?", BASE).pathname;
        check(
          from,
          response.status() === 301 && target === to,
          `${response.status()} vers ${target}`,
        );
      }),
      ...FILES.map(async (path) => {
        const response = await get(path);
        check(path, response.status() === 200, `statut ${response.status()}`);
      }),
    ]);
    await context.close();
  },
];

const queue = [...jobs];
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await job();
  }),
);
await browser.close();

console.log(notes.join("\n"));
if (problems.length === 0) console.log(`${ENGINE} : tout passe. Captures dans ${OUT}.`);
else console.log([...new Set(problems)].join("\n"));
process.exit(problems.length ? 1 : 0);
