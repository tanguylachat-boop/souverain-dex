import { Section } from "./ds";
import { T } from "./text";
import { L, useContent } from "./lang";

/**
 * Questions fréquentes des pages intérieures : des <details> natifs séparés
 * par des filets, qui s'ouvrent sans animation, comme sur l'accueil. Les
 * réponses marquées `dossier` renvoient au dossier sécurité, sur la page si
 * elle l'héberge, sinon sur la page sécurité.
 */
export function Faq({
  id = "faq",
  eyebrow,
  title,
  entries,
  dossierLabel,
  dossierOnPage = false,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  entries: ReadonlyArray<{ q: string; a: string; dossier?: boolean }>;
  /** Le lien ajouté aux réponses marquées `dossier`. */
  dossierLabel: string;
  dossierOnPage?: boolean;
}) {
  const { ui } = useContent();
  return (
    <Section id={id} label={eyebrow} title={title}>
      <div className="lx-faq">
        {entries.map((entry) => (
          <details key={entry.q} className="lx-faq-item" data-rv="">
            <summary>
              <span>
                <T>{entry.q}</T>
              </span>
            </summary>
            <p className="lx-text">
              <T>{entry.a}</T>
              {entry.dossier ? (
                <>
                  {" "}
                  {dossierOnPage ? (
                    <a href="#dossier">{dossierLabel}</a>
                  ) : (
                    <L to={ui.paths.securite} hash="dossier">
                      {dossierLabel}
                    </L>
                  )}
                </>
              ) : null}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
