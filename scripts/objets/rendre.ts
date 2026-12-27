/**
 * Rend les objets du site en images WebP transparentes, dans
 * public/visuels/objets : les images d'attente des objets en verre (les mêmes
 * formes que sur la page, dans leur pose de départ) et les quatre objets
 * satinés des cartes. Puis les lueurs du ciel, dans public/visuels/ciel. À relancer si une forme ou une couleur change.
 *
 *   npm run objets
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";
import { VERRE, VERTEX } from "../../src/components/ia/verre/glsl.ts";
import { SATIN } from "./satin.ts";

type Objet = {
  nom: string;
  frag: string;
  forme: number;
  rot: [number, number];
  px: number;
  base?: [number, number, number];
  haut?: [number, number, number];
};

const OUT = "public/visuels/objets";
const OBJETS: Objet[] = [
  { nom: "verre-x", frag: VERRE, forme: 0, rot: [0.42, -0.5], px: 860 },
  { nom: "verre-anneau", frag: VERRE, forme: 1, rot: [0.55, 0.5], px: 860 },
  { nom: "verre-anneau-face", frag: VERRE, forme: 1, rot: [0.16, -0.2], px: 860 },
  {
    nom: "carte-bulle",
    frag: SATIN,
    forme: 0,
    rot: [-0.16, 0.42],
    px: 720,
    base: [0.96, 0.24, 0.12],
    haut: [1, 0.55, 0.36],
  },
  {
    nom: "carte-coche",
    frag: SATIN,
    forme: 1,
    rot: [-0.18, -0.44],
    px: 720,
    base: [0.74, 0.1, 0.2],
    haut: [1, 0.36, 0.38],
  },
  {
    nom: "carte-barres",
    frag: SATIN,
    forme: 2,
    rot: [-0.2, 0.5],
    px: 720,
    base: [0.42, 0.13, 0.46],
    haut: [0.86, 0.36, 0.66],
  },
  {
    nom: "carte-interrupteur",
    frag: SATIN,
    forme: 3,
    rot: [-0.24, -0.4],
    px: 720,
    base: [0.15, 0.13, 0.42],
    haut: [0.5, 0.45, 0.95],
  },
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage();
await page.setContent("<!doctype html><title>objets</title>");

for (const o of OBJETS) {
  const url = await page.evaluate(
    ({ o, vertex }) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = o.px;
      const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
      if (!gl) throw new Error("WebGL indisponible");
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
          throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
        return shader;
      };
      const program = gl.createProgram()!;
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, o.frag));
      gl.linkProgram(program);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      const u = (name: string) => gl.getUniformLocation(program, name);
      gl.uniform2f(u("uRes"), o.px, o.px);
      gl.uniform1f(u("uT"), 0);
      gl.uniform2f(u("uRot"), o.rot[0], o.rot[1]);
      gl.uniform1f(u("uShape"), o.forme);
      gl.uniform1f(u("uAA"), 3);
      if (o.base) gl.uniform3f(u("uBase"), ...o.base);
      if (o.haut) gl.uniform3f(u("uHaut"), ...o.haut);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return canvas.toDataURL("image/png");
    },
    { o, vertex: VERTEX },
  );
  const png = Buffer.from(url.split(",")[1] ?? "", "base64");
  const webp = { quality: 74, alphaQuality: 86, effort: 6 };
  const info = await sharp(png).webp(webp).toFile(`${OUT}/${o.nom}.webp`);
  // Les objets en verre existent aussi en petit, pour le premier écran d'un téléphone.
  if (o.nom.startsWith("verre-"))
    await sharp(png).resize(400).webp(webp).toFile(`${OUT}/${o.nom}-400.webp`);
  console.log(`${o.nom}.webp : ${o.px} px, ${Math.round(info.size / 1024)} Ko`);
}
await browser.close();

/**
 * Les lueurs du ciel (Ciel.tsx) : des dégradés radiaux avec transparence, en
 * 192 px, que la page étire. [position de 0 à 1, rouge, vert, bleu, opacité].
 */
type Arret = [number, number, number, number, number];
const CIEL: Record<string, Arret[]> = {
  "aube-feu": [
    [0, 255, 74, 42, 1],
    [0.4, 228, 42, 52, 1],
    [0.6, 142, 21, 80, 0.92],
    [0.8, 58, 26, 122, 0.6],
    [1, 58, 26, 122, 0],
  ],
  "aube-peche": [
    [0, 255, 230, 214, 1],
    [0.34, 255, 171, 128, 1],
    [0.64, 255, 96, 56, 0.55],
    [1, 255, 96, 56, 0],
  ],
  "aube-pourpre": [
    [0, 152, 34, 190, 0.72],
    [0.56, 80, 34, 170, 0.42],
    [1, 80, 34, 170, 0],
  ],
  braise: [
    [0, 240, 64, 42, 0.62],
    [0.44, 142, 21, 80, 0.5],
    [0.72, 58, 26, 122, 0.34],
    [1, 58, 26, 122, 0],
  ],
  crepuscule: [
    [0, 142, 21, 80, 0.66],
    [0.5, 58, 26, 122, 0.5],
    [1, 58, 26, 122, 0],
  ],
  soleil: [
    [0, 255, 180, 140, 1],
    [0.26, 255, 90, 54, 1],
    [0.46, 200, 30, 60, 0.9],
    [0.7, 90, 24, 110, 0.62],
    [1, 90, 24, 110, 0],
  ],
};
const COTE = 192;
mkdirSync("public/visuels/ciel", { recursive: true });
for (const [nom, arrets] of Object.entries(CIEL)) {
  const pixels = Buffer.alloc(COTE * COTE * 4);
  for (let y = 0; y < COTE; y++)
    for (let x = 0; x < COTE; x++) {
      const r = Math.min(1, Math.hypot(x + 0.5 - COTE / 2, y + 0.5 - COTE / 2) / (COTE / 2));
      const k = Math.max(
        1,
        arrets.findIndex((a) => a[0] >= r),
      );
      const a = arrets[k - 1]!;
      const b = arrets[k]!;
      const t = (r - a[0]) / (b[0] - a[0]);
      const mix = (i: 1 | 2 | 3 | 4) => a[i] + (b[i] - a[i]) * t;
      pixels.set([mix(1), mix(2), mix(3), mix(4) * 255].map(Math.round), (y * COTE + x) * 4);
    }
  const info = await sharp(pixels, { raw: { width: COTE, height: COTE, channels: 4 } })
    .webp({ quality: 92, alphaQuality: 100, effort: 6 })
    .toFile(`public/visuels/ciel/${nom}.webp`);
  console.log(`ciel/${nom}.webp : ${(info.size / 1024).toFixed(1)} Ko`);
}
