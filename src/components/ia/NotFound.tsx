import { useRouterState } from "@tanstack/react-router";
import { langOf, type Lang } from "@/content/ia/lang";
import type { ShellContent } from "@/content/ia/shape";
import { SHELL as FR } from "@/content/ia/shell";
import { SHELL as EN } from "@/content/ia/en/shell";
import { IaPage } from "./Shell";
import { L } from "./lang";

const SHELLS: Record<Lang, ShellContent> = { fr: FR, en: EN };

/** La page 404, dans la langue du chemin demandé. Chargée seulement quand elle s'affiche. */
export function NotFound() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const shell = SHELLS[langOf(pathname)];
  const { ui, site } = shell;
  return (
    <IaPage shell={shell}>
      <section className="lx-pagehead" aria-labelledby="nf-title">
        <div className="lx-container">
          <p className="lx-label">{ui.notFound.eyebrow}</p>
          <h1 id="nf-title" className="lx-h1 lx-pagehead-title">
            {ui.notFound.title}
          </h1>
          <p className="lx-text lx-pagehead-sub">{ui.notFound.text}</p>
          <ul className="lx-pagehead-links">
            <li>
              <L to={ui.paths.home} className="lx-link">
                {ui.breadcrumbHome} →
              </L>
            </li>
            {site.NAV.links.map((l) => (
              <li key={l.label}>
                <L to={l.to} hash={"hash" in l ? l.hash : undefined} className="lx-link">
                  {l.label} →
                </L>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </IaPage>
  );
}
