import { CAS } from "@/content/home";
import { L } from "../lang";
import { Section, Visual } from "../ds";
import { T } from "../text";

/**
 * Bloc 6. Chaque cas montre son visuel, son titre et son résultat ; la
 * situation et l'intervention se déplient (<details> natif, sans animation).
 * En mobile, les cas deviennent des cartes qui défilent de côté (`lx-swipe`) ;
 * dès 1024px, le texte prend 7 colonnes et le visuel 4, à droite.
 */
export function Cas() {
  return (
    <Section id="etudes-de-cas" num={CAS.num} label={CAS.label} title={CAS.title}>
      <div className="lx-cases lx-swipe">
        {CAS.items.map((item) => (
          <article key={item.title} className="lx-case" data-rv="">
            {"visual" in item ? (
              <Visual
                className="lx-case-visual"
                file={item.visual.file}
                alt={item.visual.alt}
                ratio="3x2"
              />
            ) : null}
            <div className="lx-case-text">
              <p className="lx-label">{item.label}</p>
              <h3 className="lx-h3 lx-case-title">
                <T>{item.title}</T>
              </h3>
              <p className="lx-case-result">
                <span className="lx-label">{CAS.parts.resultat}</span>
                <T>{item.resultat}</T>
              </p>
              <details className="lx-case-more">
                <summary>{CAS.more}</summary>
                <dl className="lx-case-parts">
                  <div>
                    <dt className="lx-label">{CAS.parts.situation}</dt>
                    <dd>
                      <T>{item.situation}</T>
                    </dd>
                  </div>
                  <div>
                    <dt className="lx-label">{CAS.parts.intervention}</dt>
                    <dd>
                      <T>{item.intervention}</T>
                    </dd>
                  </div>
                </dl>
              </details>
            </div>
          </article>
        ))}
      </div>
      <p className="lx-text lx-cases-note" data-rv="">
        <T>{CAS.note}</T>{" "}
        <L to={CAS.noteLink.to} className="lx-link">
          {CAS.noteLink.label}
        </L>
      </p>
    </Section>
  );
}
