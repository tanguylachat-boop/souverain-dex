import { CAS } from "@/content/home";
import { L } from "../lang";
import { Section, Visual } from "../ds";
import { T } from "../text";

type Item = (typeof CAS.items)[number];

/** Situation, intervention, résultat, et le visuel du cas s'il en a un. */
function CaseBody({ item }: { item: Item }) {
  return (
    <div className="lx-case-body">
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
        <div>
          <dt className="lx-label">{CAS.parts.resultat}</dt>
          <dd>
            <T>{item.resultat}</T>
          </dd>
        </div>
      </dl>
      {"visual" in item ? (
        <Visual
          className="lx-case-visual"
          file={item.visual.file}
          alt={item.visual.alt}
          ratio="3x2"
        />
      ) : null}
    </div>
  );
}

/**
 * Bloc 6. Les cas sont empilés et séparés par des filets. Les premiers sont
 * dépliés ; les suivants sont des <details> natifs, qui s'ouvrent au clic
 * sans animation.
 */
export function Cas() {
  return (
    <Section id="etudes-de-cas" num={CAS.num} label={CAS.label} title={CAS.title}>
      <p className="lx-text lx-sec-sub">{CAS.sub}</p>
      <div className="lx-cases">
        {CAS.items.map((item, i) =>
          i < CAS.openCount ? (
            <article key={item.title} className="lx-case" data-rv="">
              <p className="lx-label">{item.label}</p>
              <h3 className="lx-h3 lx-case-title">
                <T>{item.title}</T>
              </h3>
              <CaseBody item={item} />
            </article>
          ) : (
            <details key={item.title} className="lx-case" data-rv="">
              <summary className="lx-case-summary">
                <span className="lx-label">{item.label}</span>
                <h3 className="lx-h3 lx-case-title">
                  <T>{item.title}</T>
                </h3>
              </summary>
              <CaseBody item={item} />
            </details>
          ),
        )}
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
