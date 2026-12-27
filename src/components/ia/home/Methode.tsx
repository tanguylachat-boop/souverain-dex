import { ChevronDown, ClipboardCheck, Plug, Search, TrendingUp } from "lucide-react";
import { METHODE, SERVICES, home } from "@/content/home";
import { Ciel } from "../Ciel";
import { Mots, T } from "../text";
import { Architecture } from "./Architecture";

/** Une icône par étape, dans l'ordre : diagnostic, audit, installation, contrôle. */
const ICONS = [Search, ClipboardCheck, Plug, TrendingUp] as const;

/**
 * Bloc 6. Quatre étapes qui s'ouvrent (une seule à la fois, par le `name` des
 * <details>), puis l'architecture complète, repliée. Le prix de l'audit ne
 * s'affiche que si `home.prixAuditPublic` est vrai.
 */
export function Methode() {
  const [sizeHead, priceHead] = METHODE.prices.head;
  return (
    <section id="methode" className="lx-nuit lx-methode" aria-labelledby="methode-titre">
      <Ciel lueurs={["crepuscule"]} />
      <div className="lx-container">
        <p className="lx-pastille" data-rv="">
          {METHODE.label}
        </p>
        <h2 id="methode-titre" className="lx-h2 lx-sec-title lx-mots" data-rv="">
          <Mots>{METHODE.title}</Mots>
        </h2>
        <div className="lx-etapes">
          {METHODE.steps.map((step, i) => {
            const Icon = ICONS[i] ?? Search;
            return (
              <details key={step.title} className="lx-etape" name="etapes" open={i === 0}>
                <summary>
                  <span className="lx-etape-icone">
                    <Icon aria-hidden="true" size={22} strokeWidth={2} />
                  </span>
                  {step.title}
                  <ChevronDown className="lx-etape-chevron" aria-hidden="true" size={24} />
                </summary>
                <p>
                  <T>{step.text}</T>
                </p>
              </details>
            );
          })}
        </div>
        {home.prixAuditPublic ? (
          <table className="lx-table" data-rv="">
            <caption className="lx-sr">{METHODE.prices.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{sizeHead}</th>
                <th scope="col">{priceHead}</th>
              </tr>
            </thead>
            <tbody>
              {METHODE.prices.rows.map(([size, price]) => (
                <tr key={size}>
                  <th scope="row">{size}</th>
                  <td>{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        <details className="lx-capot">
          <summary>
            {SERVICES.open}
            <ChevronDown aria-hidden="true" size={20} />
          </summary>
          <Architecture />
        </details>
      </div>
    </section>
  );
}
