import {
  createContext,
  useContext,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Link } from "@tanstack/react-router";
import type { ShellContent } from "@/content/ia/shape";

const ShellContext = createContext<ShellContent | null>(null);

/** Donne à toute la page les textes de la coque dans sa langue. Posé par IaPage. */
export const ShellProvider = ShellContext.Provider;

/**
 * Les textes de la coque (coordonnées, navigation, interface) dans la langue de
 * la page. Ceux de la page elle-même arrivent par ses propriétés.
 */
export function useContent(): ShellContent {
  const shell = useContext(ShellContext);
  if (!shell) throw new Error("useContent() hors d'une page : il manque IaPage.");
  return shell;
}

/**
 * Un lien interne dont la cible vient du contenu (donc typée `string`), au
 * lieu de l'union des routes que `Link` attend. La navigation côté client
 * reste celle du routeur.
 */
export function L({
  to,
  hash,
  children,
  ...rest
}: { to: string; hash?: string; children?: ReactNode } & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "children"
>) {
  const props = { ...rest, to, hash, children } as unknown as ComponentProps<typeof Link>;
  return <Link {...props} />;
}

/** Une date ISO (aaaa-mm-jj) au format suisse jj.mm.aaaa, identique dans les deux langues. */
export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}.${m}.${y}` : iso;
}
