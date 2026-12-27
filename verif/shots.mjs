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
 * sans script, les redirections, la 404 et les fichiers publics. Partout : un seul H1, aucun
 * débordement, aucune erreur, aucun bloc resté caché, des images décrites.
 *
 * Captures dans verif/captures/<moteur>/. Sortie 1 si un contrôle échoue.
 */
import { mkdirSync, rmSync } from "node:fs";
import * as playwright from "playwright";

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

/** Ouvre une page dans son propre contexte, relève ses erreurs et la referme. */
async function visit(where, options, path, act) {
  const context = await browser.newContext({ locale: "fr-CH", ...options });
  const page = await context.newPage();
  page.on("pageerror", (error) => problems.push(`${where} : ${String(error).slice(0, 160)}`));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`${where} : ${message.text().slice(0, 160)}`);
  });
  try {
    const response = await page.goto(BASE + path, { waitUntil: "load" });
    check(where, response?.status() === 200, `statut ${response?.status()}`);
    await page.waitForTimeout(700);
    await act(page);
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
      get("/ressources/inconnu").then((r) => check("404", r.status() === 404, `${r.status()}`)),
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
