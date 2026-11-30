import type { CSSProperties } from "react";

/** Variables CSS dans un attribut style, sans contorsion de typage. */
export function vars(v: Record<string, string | number>): CSSProperties {
  return v as CSSProperties;
}

const PLACEHOLDER = /(\[À [^\]]+\])/;

/**
 * Un texte du contenu, avec ses marqueurs « [À COMPLÉTER : ...] » rendus
 * visibles. Un trou se voit, il ne se devine pas. (Aucun texte publié n'en
 * contient au 30.11.2026.)
 */
export function T({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER);
  if (parts.length === 1) return <>{children}</>;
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
