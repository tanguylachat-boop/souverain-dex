/**
 * Génère les visuels de l'accueil avec l'API Higgsfield (SDK officiel
 * @higgsfield/client, version v2). Les prompts sont dans scripts/visuels.json.
 *
 * Clé : HF_CREDENTIALS=KEY_ID:KEY_SECRET dans .env.local (ignoré par git),
 * lue au lancement et jamais affichée.
 *
 *   npm run visuels -- estimer                      prix de chaque image, rien n'est généré
 *   npm run visuels -- generer <dossier> [noms]     génère et télécharge (facturé)
 *
 * Les fichiers obtenus sont des sources : les relire, puis les convertir en
 * WebP dans public/visuels (voir REFONTE.md, section 3).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  APIError,
  AuthenticationError,
  BadInputError,
  NotEnoughCreditsError,
  TimeoutError,
  ValidationError,
  config,
  higgsfield,
} from "@higgsfield/client/v2";

type Spec = {
  endpoint: string;
  variants: number;
  defaults: Record<string, unknown>;
  suffix: string;
  /** Le style des scènes avec une personne (l'histoire de la journée). */
  sceneSuffix: string;
  visuals: Array<{
    name: string;
    aspect_ratio: string;
    prompt: string;
    scene?: boolean;
    /** Nombre de versions, sinon celui du fichier. */
    variants?: number;
  }>;
};

type Job = { name: string; input: Record<string, unknown> };

const API = "https://api.higgsfield.ai";
const [mode, outDir, only] = process.argv.slice(2);

try {
  process.loadEnvFile(".env.local");
} catch {
  // Pas de .env.local : la variable peut venir de l'environnement.
}
const credentials = process.env.HF_CREDENTIALS ?? "";
if (!/^[^:\s]+:[^:\s]+$/.test(credentials)) {
  console.error(
    "HF_CREDENTIALS manque dans .env.local (format KEY_ID:KEY_SECRET). Rien n'a été envoyé.",
  );
  process.exit(1);
}
config({ credentials, maxPollTime: 15 * 60_000, pollInterval: 3_000 });

const spec = JSON.parse(readFileSync(new URL("./visuels.json", import.meta.url), "utf8")) as Spec;
const letters = (count: number) => "abcdefgh".slice(0, count).split("");
const jobs: Job[] = spec.visuals
  .filter((v) => !only || only.split(",").includes(v.name))
  .flatMap((v) =>
    letters(v.variants ?? spec.variants).map((letter) => ({
      name: `${v.name}-${letter}`,
      input: {
        ...spec.defaults,
        aspect_ratio: v.aspect_ratio,
        prompt: `${v.prompt} ${v.scene ? spec.sceneSuffix : spec.suffix}`,
      },
    })),
  );

/** Le motif d'échec d'une erreur du SDK, sans jamais reprendre la clé. */
function reason(error: unknown): string {
  if (error instanceof AuthenticationError) return "clé refusée (401)";
  if (error instanceof NotEnoughCreditsError) return "solde insuffisant (403)";
  if (error instanceof ValidationError || error instanceof BadInputError) {
    return `paramètres refusés : ${JSON.stringify(error.message).slice(0, 300)}`;
  }
  if (error instanceof TimeoutError)
    return "pas de réponse dans les 15 minutes (demande annulée ou bloquée)";
  if (error instanceof APIError) return `erreur de l'API : ${error.message.slice(0, 300)}`;
  return error instanceof Error ? error.message.slice(0, 300) : String(error);
}

async function estimate(job: Job): Promise<number | null> {
  const res = await fetch(`${API}/estimate/${spec.endpoint}`, {
    method: "POST",
    headers: { Authorization: `Key ${credentials}`, "Content-Type": "application/json" },
    body: JSON.stringify(job.input),
  });
  if (!res.ok) {
    console.log(
      `${job.name} : estimation refusée (${res.status}) ${(await res.text()).slice(0, 200)}`,
    );
    return null;
  }
  // Prix fixe (`usd`) ou, pour les modèles facturés au jeton, une description
  // du tarif (`pricing_description`) : le coût réel n'est connu qu'à la fin.
  const body = (await res.json()) as { usd?: string; pricing_description?: string };
  if (body.usd === undefined) {
    console.log(`${job.name} : facturé au jeton. ${body.pricing_description ?? ""}`);
    return null;
  }
  console.log(`${job.name} : ${body.usd} USD`);
  return Number(body.usd);
}

async function generate(job: Job, dir: string): Promise<boolean> {
  try {
    const result = await higgsfield.subscribe(spec.endpoint, {
      input: job.input,
      withPolling: true,
    });
    if (result.status !== "completed" || !result.images?.length) {
      // L'API renvoie la raison d'un échec dans `error` (par exemple un solde épuisé).
      const { error } = result as { error?: string | null };
      console.log(
        `${job.name} : ${result.status}, ${error ?? "aucune image"} (${result.request_id})`,
      );
      return false;
    }
    for (const [i, image] of result.images.entries()) {
      const res = await fetch(image.url);
      if (!res.ok) throw new Error(`téléchargement refusé (${res.status})`);
      const type = res.headers.get("content-type") ?? "";
      const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg";
      const file = join(dir, `${job.name}${result.images.length > 1 ? `-${i + 1}` : ""}.${ext}`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      console.log(`${job.name} : terminé, ${file} (${result.request_id})`);
    }
    return true;
  } catch (error) {
    console.log(`${job.name} : échec, ${reason(error)}`);
    return false;
  }
}

if (mode === "estimer") {
  const prices: number[] = [];
  for (const job of jobs) {
    const price = await estimate(job);
    // Tarif au jeton ou estimation refusée : inutile de répéter pour chaque image.
    if (price === null) break;
    prices.push(price);
  }
  if (prices.length) {
    const total = prices.reduce((a, b) => a + b, 0);
    console.log(`Total pour ${prices.length} images : ${total.toFixed(3)} USD`);
  }
} else if (mode === "generer" && outDir) {
  mkdirSync(outDir, { recursive: true });
  // Trois demandes à la fois, pour ne pas remplir la file du compte.
  const queue = [...jobs];
  let ok = 0;
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) {
        if (await generate(job, outDir)) ok += 1;
      }
    }),
  );
  console.log(`${ok} image(s) sur ${jobs.length} générée(s).`);
  process.exit(ok === jobs.length ? 0 : 1);
} else {
  console.error(
    "Usage : npm run visuels -- estimer | generer <dossier> [noms séparés par des virgules]",
  );
  process.exit(1);
}
