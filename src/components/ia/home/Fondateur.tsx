import { FONDATEUR, home } from "@/content/home";
import { Section, Visual, hasVisual } from "../ds";
import { T } from "../text";

/**
 * Bloc 11. Avec la photo : la photo 4:5 sur 4 colonnes, le texte sur 6.
 * Sans photo : le texte seul sur 8 colonnes, aucune image de remplacement.
 * L'étiquette tient lieu de titre de section.
 */
export function Fondateur() {
  const withPhoto = home.photoFondateur && hasVisual(FONDATEUR.visual.file);
  return (
    <Section id="fondateur" num={FONDATEUR.num} label={FONDATEUR.label} labelIsHeading>
      <div className={`lx-founder${withPhoto ? " has-photo" : ""}`}>
        {withPhoto ? (
          <Visual
            className="lx-founder-photo"
            file={FONDATEUR.visual.file}
            alt={FONDATEUR.visual.alt}
            ratio="4x5"
          />
        ) : null}
        <p className="lx-founder-text" data-rv="">
          <T>{FONDATEUR.text}</T>
        </p>
      </div>
    </Section>
  );
}
