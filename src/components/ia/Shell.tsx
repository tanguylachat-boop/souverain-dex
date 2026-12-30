import { useRef, type ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useReveal } from "./effects";
import { ShellProvider } from "./lang";
import type { ShellContent } from "@/content/ia/shape";

/**
 * La coque de chaque page : lien d'évitement, en-tête fixe, contenu, pied de
 * page. `shell` porte ses textes dans la langue de la page.
 */
export function IaPage({ shell, children }: { shell: ShellContent; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <ShellProvider value={shell}>
      <a className="lx-skip" href="#main">
        {shell.ui.skipLink}
      </a>
      <Header />
      <main id="main" className="lx-main" ref={root} tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </ShellProvider>
  );
}
