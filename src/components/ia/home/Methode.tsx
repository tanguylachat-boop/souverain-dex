import { METHODE, home } from "@/content/home";
import { Section } from "../ds";
import { num } from "./num";
import { T } from "../text";

/**
 * Bloc 8. Quatre étapes numérotées en ligne (empilées en mobile), puis le prix
 * de l'audit, seulement si `home.prixAuditPublic` est vrai.
 */
export function Methode() {
  const [sizeHead, priceHead] = METHODE.prices.head;
  return (
    <Section id="methode" num={METHODE.num} label={METHODE.label} title={METHODE.title}>
      <ol className="lx-steps lx-swipe">
        {METHODE.steps.map((step, i) => (
          <li key={step.title} data-rv="" data-num={num(i)}>
            <h3 className="lx-h3">{step.title}</h3>
            <p>
              <T>{step.text}</T>
            </p>
          </li>
        ))}
      </ol>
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
    </Section>
  );
}
