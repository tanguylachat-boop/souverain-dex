import { useRef } from "react";
import { Check, ChevronDown } from "lucide-react";
import { PREUVE } from "@/content/home";
import { usePassage } from "../effects";
import { L } from "../lang";
import { Visual } from "../ds";
import { Mots, T, nb, vars } from "../text";

/** Avant, après, et le « comment » replié : la même forme pour chaque cas. */
function AvantApres({ before, after, how }: { before: string; after: string; how: string }) {
  return (
    <div>
      <dl className="lx-avant">
        <div className="is-avant">
          <dt>{PREUVE.before}</dt>
          <dd>
            <T>{before}</T>
          </dd>
        </div>
        <div className="is-apres">
          <dt>{PREUVE.after}</dt>
          <dd>
            <T>{after}</T>
          </dd>
        </div>
      </dl>
      <details className="lx-comment">
        <summary>
          {PREUVE.how}
          <ChevronDown aria-hidden="true" size={18} />
        </summary>
        <p>
          <T>{how}</T>
        </p>
      </details>
    </div>
  );
}

/**
 * Bloc 5. Le premier cas en grand, avec les écrans du système dans un
 * ordinateur et un téléphone dessinés en CSS et ses trois étapes qui
 * s'affichent l'une après l'autre ; les autres cas en cartes.
 */
export function Preuve() {
  const { main } = PREUVE;
  const scene = useRef<HTMLDivElement>(null);
  usePassage(scene);
  return (
    <section id="etudes-de-cas" className="lx-section lx-preuve" aria-labelledby="cas-titre">
      <div className="lx-container">
        <p className="lx-label lx-pastille" data-rv="">
          {PREUVE.label}
        </p>
        <h2 id="cas-titre" className="lx-h2 lx-sec-title lx-mots" data-rv="">
          <Mots>{PREUVE.title}</Mots>
        </h2>

        <div className="lx-scene" ref={scene} data-rv="">
          <div className="lx-portable">
            <div className="lx-portable-ecran">
              <picture>
                {/* Sur téléphone, le planning seul, sans la colonne de menus. */}
                <source
                  media="(max-width: 899px)"
                  srcSet="/visuels/ecran-planning-mobile.webp"
                  width={960}
                  height={600}
                />
                <img
                  src="/visuels/ecran-planning.webp"
                  alt={main.laptopAlt}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
          <div className="lx-tel">
            <img
              src="/visuels/ecran-technicien.webp"
              alt={main.phoneAlt}
              width={560}
              height={1212}
              loading="lazy"
              decoding="async"
            />
          </div>
          <ol className="lx-flux">
            {main.flow.map((stage, i) => (
              <li key={stage} style={vars({ "--i": i })}>
                <Check aria-hidden="true" strokeWidth={3.5} />
                {stage}
              </li>
            ))}
          </ol>
        </div>
        <p className="lx-scene-note">{main.caption}</p>

        <div className="lx-cas-tete">
          <div>
            <p className="lx-cas-tag">{main.tag}</p>
            <h3 className="lx-h3">{nb(main.title)}</h3>
          </div>
          <AvantApres before={main.before} after={main.after} how={main.how} />
        </div>

        <div className="lx-cas-liste lx-swipe">
          {PREUVE.items.map((item, i) => (
            <article key={item.title} className="lx-cas" data-rv="" style={vars({ "--d": i })}>
              <div className={`lx-cas-image${"visual" in item ? "" : " is-nous"}`}>
                {"visual" in item ? (
                  <Visual
                    file={item.visual.file}
                    alt={item.visual.alt}
                    sizes="(min-width: 900px) 290px, 84vw"
                  />
                ) : (
                  <img
                    src="/visuels/objets/verre-x-400.webp"
                    alt=""
                    width={400}
                    height={400}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <p className="lx-cas-pastille">{item.tag}</p>
              </div>
              <div className="lx-cas-texte">
                <p className="lx-cas-lieu">{item.place}</p>
                <h3 className="lx-h3">{nb(item.title)}</h3>
                <AvantApres before={item.before} after={item.after} how={item.how} />
              </div>
            </article>
          ))}
        </div>
        <p className="lx-scene-note">{PREUVE.itemsCaption}</p>
        <p className="lx-text lx-cas-note" data-rv="">
          <T>{PREUVE.note}</T>{" "}
          <L to={PREUVE.noteLink.to} className="lx-link">
            {PREUVE.noteLink.label}
          </L>
        </p>
      </div>
    </section>
  );
}
