import { VERRE, VERTEX } from "./glsl";
import type { DeOuvrier, Reglage, VersOuvrier } from "./messages";

/**
 * Dessine les objets en verre dans un fil à part (Web Worker) : ni le
 * démarrage de la carte graphique, ni la compilation, ni le dessin ne
 * bloquent la page. Un objet ne tourne que s'il est à l'écran. Si l'appareil
 * ne suit pas, la définition baisse, puis l'image d'attente revient. Sans
 * carte graphique (ou avec une carte simulée), rien ne démarre.
 */
type Objet = {
  gl: WebGLRenderingContext;
  canvas: OffscreenCanvas;
  program: WebGLProgram;
  reglage: Reglage;
  at: Record<string, WebGLUniformLocation | null>;
  pret: boolean;
  vivant: boolean;
  visible: boolean;
  px: number;
  temps: number;
  y0: number;
};

const port = self as unknown as {
  postMessage(message: DeOuvrier): void;
  onmessage: ((event: MessageEvent<VersOuvrier>) => void) | null;
};
const objets = new Map<number, Objet>();
const souris = { x: 0, y: 0, tx: 0, ty: 0 };
let defile = 0;
let demande = 0;
let dernier = 0;
let lent = 0;
let fluide = 0;
let echelle = 1;
let reprises = 0;

/** L'image d'attente reprend sa place, et la carte graphique récupère son contexte. */
function figer(id: number) {
  const objet = objets.get(id);
  objets.delete(id);
  if (objet && !objet.gl.isContextLost())
    objet.gl.getExtension("WEBGL_lose_context")?.loseContext();
  port.postMessage({ type: "fige", id });
}

function naitre(id: number, canvas: OffscreenCanvas, reglage: Reglage) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return figer(id);
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const carte = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "");
  if (/swiftshader|llvmpipe|software|basic render/i.test(carte)) return figer(id);

  const compiler = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const sommets = compiler(gl.VERTEX_SHADER, VERTEX);
  const pixels = compiler(gl.FRAGMENT_SHADER, VERRE);
  const program = gl.createProgram();
  if (!program || !sommets || !pixels) return figer(id);
  gl.attachShader(program, sommets);
  gl.attachShader(program, pixels);
  gl.linkProgram(program);
  canvas.addEventListener("webglcontextlost", () => figer(id));
  const base = { gl, canvas, program, reglage, at: {}, pret: false, vivant: false };
  objets.set(id, { ...base, visible: false, px: 0, temps: 0, y0: defile });
}

/** Faux tant que la carte compile (en parallèle quand elle sait le faire). */
function preparer(id: number, o: Objet): boolean {
  const { gl, program } = o;
  const parallele = gl.getExtension("KHR_parallel_shader_compile") as {
    COMPLETION_STATUS_KHR: number;
  } | null;
  if (parallele && !gl.getProgramParameter(program, parallele.COMPLETION_STATUS_KHR)) return false;
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Objet en verre : image fixe.", gl.getProgramInfoLog(program));
    figer(id);
    return false;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  for (const name of ["uRes", "uT", "uRot", "uShape", "uAA"])
    o.at[name] = gl.getUniformLocation(program, name);
  gl.uniform1f(o.at.uShape ?? null, o.reglage.shape);
  gl.uniform1f(o.at.uAA ?? null, 1);
  o.pret = true;
  return true;
}

function dessiner(id: number, o: Objet, delta: number) {
  if (!o.pret && !preparer(id, o)) return;
  const { gl, canvas, at } = o;
  const { rot, sway } = o.reglage;
  o.temps += delta / 1000;
  const px = Math.max(64, Math.round(o.px * echelle));
  if (canvas.width !== px) {
    canvas.width = px;
    canvas.height = px;
    gl.viewport(0, 0, px, px);
  }
  const tour = (defile - o.y0) * 0.0018;
  gl.uniform2f(at.uRes ?? null, px, px);
  gl.uniform1f(at.uT ?? null, o.temps);
  gl.uniform2f(
    at.uRot ?? null,
    rot[0] + sway[0] * (Math.sin(o.temps * 0.52) + tour) + souris.y * 0.5,
    rot[1] + sway[1] * (Math.sin(o.temps * 0.37) + tour) + souris.x * 0.8,
  );
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (!o.vivant) {
    o.vivant = true;
    port.postMessage({ type: "vivant", id });
  }
}

function image(maintenant: number) {
  demande = 0;
  const visibles = [...objets].filter(([, o]) => o.visible);
  if (visibles.length === 0) {
    dernier = 0;
    return;
  }
  const delta = dernier ? maintenant - dernier : 16;
  // Écran à 120 images par seconde : une sur deux suffit.
  if (delta >= 12) {
    dernier = maintenant;
    // Le seuil laisse passer 30 images par seconde, le mode économie d'un iPhone.
    const dessinent = visibles.some(([, o]) => o.vivant);
    lent = dessinent && delta > 45 ? lent + (delta > 160 ? 4 : 1) : Math.max(0, lent - 1);
    if (lent > 12) {
      lent = 0;
      fluide = 0;
      echelle *= 0.7;
      if (echelle < 0.45) {
        for (const id of [...objets.keys()]) figer(id);
        return;
      }
    }
    // Un ralentissement passager ne laisse pas l'objet flou : deux reprises au plus,
    // pour ne pas osciller sur un appareil vraiment lent.
    fluide = dessinent && delta < 24 ? fluide + 1 : 0;
    if (echelle < 1 && fluide > 240 && reprises < 2) {
      echelle = Math.min(1, echelle / 0.7);
      fluide = 0;
      reprises += 1;
    }
    souris.x += (souris.tx - souris.x) * 0.06;
    souris.y += (souris.ty - souris.y) * 0.06;
    for (const [id, o] of visibles) dessiner(id, o, Math.min(delta, 100));
  }
  demande = requestAnimationFrame(image);
}

port.onmessage = ({ data }) => {
  if (data.type === "defile") defile = data.y;
  else if (data.type === "souris") {
    souris.tx = data.x;
    souris.ty = data.y;
  } else if (data.type === "naitre") naitre(data.id, data.canvas, data.reglage);
  else {
    const o = objets.get(data.id);
    if (!o) return;
    defile = data.y;
    // La pose de départ est celle du premier passage à l'écran, où que soit la page.
    if (data.visible && o.px === 0) o.y0 = data.y;
    o.visible = data.visible;
    if (data.visible) o.px = data.px;
    if (data.visible && !demande) demande = requestAnimationFrame(image);
  }
};
