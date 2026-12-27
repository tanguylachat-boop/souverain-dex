import type { ReactNode } from "react";
import { Mots, nb } from "./text";

/**
 * Les briques du système de design partagées par les pages : la section
 * (étiquette, titre), le nom du site et le visuel (image livrée ou bloc aux
 * mêmes proportions).
 */

/**
 * Une section : l'étiquette en pastille, puis le titre H2 qui monte mot par
 * mot. Sans `title`, l'étiquette devient elle-même le titre de la section
 * (`labelIsHeading`), pour garder une hiérarchie de titres sans saut.
 */
export function Section({
  id,
  label,
  title,
  lede,
  aside,
  labelIsHeading = false,
  children,
}: {
  id: string;
  label: string;
  title?: string;
  /** Une ligne sous le titre, en texte secondaire. */
  lede?: ReactNode;
  /** Un lien aligné sur le titre, à droite en desktop. */
  aside?: ReactNode;
  labelIsHeading?: boolean;
  children?: ReactNode;
}) {
  const headingId = `${id}-titre`;
  const Label = labelIsHeading ? "h2" : "p";
  return (
    <section id={id} className="lx-section" aria-labelledby={headingId}>
      <div className="lx-container">
        <Label
          className="lx-label lx-pastille"
          id={labelIsHeading ? headingId : undefined}
          data-rv=""
        >
          {nb(label)}
        </Label>
        {title ? (
          <div className="lx-sec-head">
            <h2 id={headingId} className="lx-h2 lx-sec-title lx-mots" data-rv="">
              <Mots>{title}</Mots>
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

/** Le nom du site, avec le X dans la couleur du feu : le signe « multiplié par ». */
export function Marque({ name }: { name: string }) {
  const [before, ...after] = name.split("X");
  if (after.length === 0) return <>{name}</>;
  return (
    <>
      {before}
      <span className="lx-brand-x">X</span>
      {after.join("X")}
    </>
  );
}

const DELIVERED = new Set(__VISUELS__);

/** Vrai si le fichier a été déposé dans public/visuels avant le build. */
export function hasVisual(file: string): boolean {
  return DELIVERED.has(file);
}

/**
 * Un visuel 3:2 de public/visuels : `nom.webp` en 1536 px et, s'il est déposé,
 * `nom-800.webp` pour les écrans étroits. Tant que le fichier manque, un bloc
 * aux bonnes proportions tient sa place, masqué aux lecteurs d'écran.
 */
export function Visual({
  file,
  alt,
  sizes = "(min-width: 900px) 520px, calc(100vw - 40px)",
}: {
  file: string;
  alt: string;
  sizes?: string;
}) {
  const present = hasVisual(file);
  const smallFile = file.replace(/\.webp$/, "-800.webp");
  const srcSet = hasVisual(smallFile)
    ? `/visuels/${smallFile} 800w, /visuels/${file} 1536w`
    : undefined;
  return (
    <div className="lx-visual is-3x2" aria-hidden={present ? undefined : true}>
      {present ? (
        <img
          src={`/visuels/${file}`}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={1536}
          height={1024}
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
