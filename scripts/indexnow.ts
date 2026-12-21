/**
 * Prévient Bing et les autres moteurs du protocole IndexNow (Yandex, Seznam,
 * Naver, Yep) que des pages ont changé, pour qu'ils les relisent sans attendre
 * leur prochain passage. Bing alimente aussi Copilot.
 *
 * À lancer après la mise en production, jamais avant : le moteur vérifie la
 * clé sur le site en ligne.
 *
 *   npm run indexnow                          toutes les URL du sitemap
 *   npm run indexnow -- /fiduciaires /mentia  seulement ces chemins
 */

import { readFileSync } from "node:fs";

const HOST = "lxstudio.ch";
/** Publique par conception : le fichier public/<clé>.txt la publie. */
const KEY = "7b4a386e08be63d0a5a85f889bef94fc";
const KEY_URL = `https://${HOST}/${KEY}.txt`;

const args = process.argv.slice(2);
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const urlList =
  args.length > 0
    ? args.map((p) => new URL(p, `https://${HOST}`).href)
    : [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].flatMap((m) => (m[1] ? [m[1]] : []));

const foreign = urlList.filter((u) => new URL(u).host !== HOST);
if (urlList.length === 0 || foreign.length > 0) {
  console.error(
    urlList.length === 0 ? "Aucune URL à envoyer." : `URL hors de ${HOST} : ${foreign.join(", ")}`,
  );
  process.exit(1);
}

/** Le moteur refuse l'envoi si la clé n'est pas en ligne : on le vérifie avant. */
async function keyOnline(): Promise<boolean> {
  try {
    const res = await fetch(KEY_URL);
    return res.ok && (await res.text()).trim() === KEY;
  } catch (error) {
    console.error(`Lecture de ${KEY_URL} impossible :`, error);
    return false;
  }
}

if (!(await keyOnline())) {
  console.error(`La clé n'est pas en ligne sur ${KEY_URL}. Déployer d'abord en production.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList }),
});
// 200 : reçu. 202 : reçu, clé en cours de vérification par le moteur.
console.log(`IndexNow ${res.status} : ${urlList.length} URL envoyée(s).`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
