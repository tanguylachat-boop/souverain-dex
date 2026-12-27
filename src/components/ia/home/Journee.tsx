import { useCallback, useRef, useState } from "react";
import { JOURNEE } from "@/content/home";
import { useAfterLoad, useStickyProgress } from "../effects";
import { T, nb, vars } from "../text";

const COUNT = JOURNEE.steps.length;

/**
 * Bloc 2. La journée du client : la scène reste collée à l'écran et le
 * défilement fait passer l'heure, de ce soir 21:40 au samedi. Les cinq textes
 * sont dans la page dès le départ (moteurs, lecteurs d'écran, page sans
 * script) ; seule leur opacité change.
 */
export function Journee() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const ready = useAfterLoad();
  const onProgress = useCallback(
    (p: number) => setStep(Math.min(COUNT - 1, Math.floor(p * COUNT + 0.001))),
    [],
  );
  useStickyProgress(root, onProgress);

  return (
    <>
      <section
        id="journee"
        ref={root}
        className="lx-jour"
        aria-labelledby="journee-titre"
        style={vars({ "--n": COUNT })}
      >
        <h2 id="journee-titre" className="lx-sr">
          {JOURNEE.title}
        </h2>
        <div className="lx-jour-scene">
          <div className="lx-jour-ciels" aria-hidden="true">
            {JOURNEE.steps.map((s, i) => (
              <i key={s.id} className={i === step ? "is-on" : undefined} />
            ))}
          </div>
          {/* `hidden` : une image différée et masquée n'est pas téléchargée. */}
          <div className="lx-jour-images" hidden={!ready}>
            {JOURNEE.steps.map((s, i) => (
              <picture key={s.id} className={`lx-jour-image${i === step ? " is-on" : ""}`}>
                <source
                  type="image/avif"
                  srcSet={`/visuels/journee-${s.id}-720.avif 720w, /visuels/journee-${s.id}.avif 1080w`}
                  // 60vw sur téléphone : derrière un voile et en mouvement, 720 px suffisent.
                  sizes="(min-width: 900px) 520px, 60vw"
                />
                <img
                  src={`/visuels/journee-${s.id}-720.webp`}
                  alt={s.alt}
                  width={720}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            ))}
          </div>
          <div className="lx-jour-barres" aria-hidden="true">
            {JOURNEE.steps.map((s, i) => (
              <i key={s.id} style={vars({ "--i": i })} />
            ))}
          </div>
          <ol className="lx-jour-etapes">
            {JOURNEE.steps.map((s, i) => (
              <li
                key={s.id}
                className={`lx-jour-etape${i === step ? " is-on" : i < step ? " is-passee" : ""}`}
              >
                <p className="lx-jour-quand">
                  {s.when}
                  <span className="lx-jour-heure">{s.time}</span>
                </p>
                <h3 className="lx-h3">{nb(s.title)}</h3>
                <p className="lx-jour-texte">
                  <T>{s.text}</T>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <p className="lx-jour-note">{JOURNEE.note}</p>
    </>
  );
}
