import { useRef, type ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useReveal } from "./effects";
import { useContent } from "./lang";

/** La coque de chaque page : lien d'évitement, en-tête fixe, contenu, pied de page. */
export function IaPage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const { ui } = useContent();
  useReveal(root);
  return (
    <>
      <a className="lx-skip" href="#main">
        {ui.skipLink}
      </a>
      <Header />
      <main id="main" className="lx-main" ref={root} tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
