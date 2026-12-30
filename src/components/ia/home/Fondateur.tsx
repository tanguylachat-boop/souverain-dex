import { Phone } from "lucide-react";
import { FONDATEUR, home } from "@/content/home";
import { SITE } from "@/content/ia/site";
import { hasVisual } from "../ds";
import { Mots, T } from "../text";

/**
 * Bloc 8. Le fondateur, face au visiteur devant le lever du soleil, et son
 * numéro à toucher du doigt. Sans photo (`photoFondateur: false`), le texte
 * reste seul.
 */
export function Fondateur() {
  const withPhoto = home.photoFondateur && hasVisual(FONDATEUR.visual.file);
  return (
    <section
      id="fondateur"
      className={`lx-nuit lx-fond${withPhoto ? " has-photo" : ""}`}
      aria-labelledby="fondateur-titre"
    >
      <div className="lx-container lx-fond-cadre">
        <div className="lx-fond-texte">
          <p className="lx-pastille" data-rv="">
            {FONDATEUR.label}
          </p>
          <h2 id="fondateur-titre" className="lx-h2 lx-sec-title lx-mots" data-rv="">
            <Mots>{FONDATEUR.title}</Mots>
          </h2>
          <p className="lx-text lx-sec-sub" data-rv="">
            <T>{FONDATEUR.text}</T>
          </p>
          <a className="lx-btn is-light" href={SITE.phoneHref}>
            <Phone aria-hidden="true" size={19} strokeWidth={2.25} />
            {FONDATEUR.call}
          </a>
          <p className="lx-fond-tel">{SITE.phone}</p>
        </div>
        {withPhoto ? (
          <img
            className="lx-fond-photo"
            src={`/visuels/${FONDATEUR.visual.file}`}
            alt={FONDATEUR.visual.alt}
            width={1080}
            height={1080}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>
    </section>
  );
}
