import type { ReactNode } from "react";
import { T, nb } from "./text";

/**
 * Premier écran des pages intérieures, dans le système de l'accueil : l'aube
 * et le X de verre, l'étiquette en pastille, le titre H1, le chapeau, puis le
 * bouton principal et un lien secondaire. Rien n'y apparaît au défilement :
 * tout est lisible dès le premier affichage.
 */
export function PageHero({
  eyebrow,
  title,
  sub,
  children,
  meta,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  children?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <section className="lx-pagehead" aria-labelledby="page-title">
      <div className="lx-container">
        <p className="lx-label lx-pastille">{eyebrow}</p>
        <h1 id="page-title" className="lx-h1 lx-pagehead-title">
          {nb(title)}
        </h1>
        {sub ? (
          <p className="lx-text lx-pagehead-sub">
            <T>{sub}</T>
          </p>
        ) : null}
        {meta}
        {children ? <div className="lx-pagehead-actions">{children}</div> : null}
      </div>
    </section>
  );
}
