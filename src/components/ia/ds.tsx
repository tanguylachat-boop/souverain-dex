import type { CSSProperties, ReactNode } from "react";
import { nb } from "./text";

/**
 * Les briques du système de design partagées par les pages : la section
 * (filet, ligne d'en-tête numérotée, titre) et le visuel (image livrée ou
 * bloc encre aux mêmes proportions).
 */

/**
 * Une section : filet pleine largeur, puis la ligne d'en-tête (numéro en
 * signal, étiquette), puis le titre H2. Sans `title`, l'étiquette devient
 * elle-même le titre de la section (`labelIsHeading`), pour garder une
 * hiérarchie de titres sans saut.
 */
export function Section({
  id,
  num,
  label,
  title,
  lede,
  aside,
  dark = false,
  labelIsHeading = false,
  className = "",
  children,
}: {
  id: string;
  num?: string;
  label: string;
  title?: string;
  /** Une ligne sous le titre, en texte secondaire. */
  lede?: ReactNode;
  /** Un lien aligné sur le titre, à droite en desktop. */
  aside?: ReactNode;
  dark?: boolean;
  labelIsHeading?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const headingId = `${id}-titre`;
  const Label = labelIsHeading ? "h2" : "p";
  return (
    <section
      id={id}
      className={`${dark ? "lx-dark" : "lx-section"} ${className}`.trim()}
      aria-labelledby={headingId}
    >
      <div className="lx-container">
        <Label
          className="lx-label lx-sec-label"
          data-num={num}
          id={labelIsHeading ? headingId : undefined}
        >
          {nb(label)}
        </Label>
        {title ? (
          <div className="lx-sec-head">
            <h2 id={headingId} className="lx-h2 lx-sec-title" data-rv="">
              {nb(title)}
            </h2>
            {aside ? (
              <div className="lx-sec-aside" data-rv="">
                {aside}
              </div>
            ) : null}
          </div>
        ) : null}
        {lede ? (
          <p className="lx-text lx-sec-sub" data-rv="">
            {typeof lede === "string" ? nb(lede) : lede}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

const DELIVERED = new Set(__VISUELS__);

/** Vrai si le fichier a été déposé dans public/visuels avant le build. */
export function hasVisual(file: string): boolean {
  return DELIVERED.has(file);
}

/**
 * Les largeurs livrées par format : `nom.webp` en plein format et, s'il est
 * déposé, `nom-640.webp` (4:5) ou `nom-800.webp` (3:2) pour les écrans
 * étroits.
 */
const WIDTHS = { "4x5": { small: 640, full: 1024 }, "3x2": { small: 800, full: 1536 } } as const;

/**
 * La largeur affichée de chaque emplacement (grille de 12 colonnes de 78px,
 * marges de 24px sous 1024px), pour que le navigateur choisisse le fichier.
 */
export const VISUAL_SIZES = {
  hero: "(min-width: 1024px) 486px, (min-width: 600px) 560px, calc(100vw - 48px)",
  side: "(min-width: 1024px) 384px, calc(100vw - 48px)",
} as const;

/**
 * Un visuel de public/visuels. Tant que le fichier manque, un bloc encre aux
 * bonnes proportions tient sa place (brief, section 4) ; il est décoratif et
 * masqué aux lecteurs d'écran. Toujours en chargement différé, hero compris :
 * en mobile il est sous le pli et le plus grand élément du premier écran est
 * le titre, que l'image ralentissait (Lighthouse mobile 94-95 chargé tout de
 * suite, 95 stable en différé ; desktop 100, LCP 0,6 s).
 */
export function Visual({
  file,
  alt,
  ratio,
  sizes = VISUAL_SIZES.side,
  className = "",
}: {
  file: string;
  alt: string;
  ratio: "4x5" | "3x2";
  sizes?: string;
  className?: string;
}) {
  const present = hasVisual(file);
  const { small, full } = WIDTHS[ratio];
  const smallFile = file.replace(/\.webp$/, `-${small}.webp`);
  const srcSet = hasVisual(smallFile)
    ? `/visuels/${smallFile} ${small}w, /visuels/${file} ${full}w`
    : undefined;
  return (
    <div
      className={`lx-visual is-${ratio} ${className}`.trim()}
      aria-hidden={present ? undefined : true}
    >
      {present ? (
        <img
          src={`/visuels/${file}`}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={full}
          height={ratio === "4x5" ? (full * 5) / 4 : (full * 2) / 3}
          loading="lazy"
          decoding="async"
        />
      ) : null}
    </div>
  );
}

/** Un lien externe vers une source : nouvel onglet, annoncé aux lecteurs d'écran. */
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="lx-sr"> (nouvel onglet)</span>
    </a>
  );
}

/** Les numéros décoratifs des sections d'une page, dans l'ordre d'appel : 01, 02, 03... */
export function numbering(): () => string {
  let count = 0;
  return () => {
    count += 1;
    return String(count).padStart(2, "0");
  };
}

/**
 * Un bandeau de faits : une ligne de filets verticaux en desktop, deux par
 * deux en mobile (le dernier fait d'un nombre impair prend toute la ligne).
 */
export function FactsBand({ items }: { items: ReadonlyArray<string> }) {
  return (
    <div className="lx-facts">
      <div className="lx-container">
        <ul className="lx-facts-list" style={{ "--cols": items.length } as CSSProperties}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
