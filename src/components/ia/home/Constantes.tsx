import { Hand, KeyRound, LockKeyhole } from "lucide-react";
import { CONSTANTES } from "@/content/home";
import { L } from "../lang";
import { Visual } from "../ds";
import { Mots, T, nb, vars } from "../text";

const ICONS = { donnees: LockKeyhole, decision: Hand, propriete: KeyRound } as const;

/** Bloc 7. Ce qui ne change pas : les données, la décision, la propriété du système. */
export function Constantes() {
  return (
    <section id="securite" className="lx-section" aria-labelledby="securite-titre">
      <div className="lx-container">
        <h2 id="securite-titre" className="lx-h2 lx-mots" data-rv="">
          <Mots>{CONSTANTES.title}</Mots>
        </h2>
        <div className="lx-const">
          <Visual file={CONSTANTES.visual.file} alt={CONSTANTES.visual.alt} />
          <div>
            <ul>
              {CONSTANTES.items.map((item, i) => {
                const Icon = ICONS[item.icon];
                return (
                  <li key={item.title} data-rv="" style={vars({ "--d": i })}>
                    <span className="lx-const-icone">
                      <Icon aria-hidden="true" size={26} strokeWidth={2} />
                    </span>
                    <h3 className="lx-h3">{nb(item.title)}</h3>
                    <p>
                      <T>{item.text}</T>
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="lx-const-lien">
              <L to={CONSTANTES.link.to} className="lx-link">
                {CONSTANTES.link.label}
              </L>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
