import { Fragment, type CSSProperties } from "react";

/** Variables CSS dans un attribut style, sans contorsion de typage. */
export function vars(v: Record<string, string | number>): CSSProperties {
  return v as CSSProperties;
}

const PLACEHOLDER = /(\[À [^\]]+\])/;
const NB_BEFORE = / ([?!:;»])/g;
const NB_AFTER = /(«) /g;

/**
 * Typographie française : une espace insécable avant ? ! : ; » et après «,
 * pour qu'aucun signe ne commence une ligne. Le texte ne change pas.
 */
export function nb(text: string): string {
  return text.replace(NB_BEFORE, "\u00a0$1").replace(NB_AFTER, "$1\u00a0");
}

/**
 * Un texte du contenu, avec la typographie de nb() et ses marqueurs
 * « [À COMPLÉTER : ...] » rendus visibles. Un trou se voit, il ne se devine pas. (Aucun texte publié n'en
 * contient au 30.11.2026.)
 */
export function T({ children }: { children: string }) {
  const text = nb(children);
  const parts = text.split(PLACEHOLDER);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[À ") ? (
          <mark key={i} className="lx-placeholder">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

/**
 * Un titre découpé en mots, pour qu'ils montent l'un après l'autre à
 * l'apparition (`lx-mots`, base.css). Les espaces insécables de nb() gardent
 * un signe avec son mot. Le texte lu par un lecteur d'écran ne change pas.
 */
export function Mots({ children }: { children: string }) {
  const words = nb(children).split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="lx-mot">
            <span style={vars({ "--i": i })}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
