import { SERVICES } from "@/content/home";
import { Section } from "../ds";
import { T } from "../text";

/**
 * Bloc 4. Cinq lignes : le service en H3 sur 4 colonnes, la description sur 8.
 * En mobile, des cartes qui défilent de côté (`lx-swipe`).
 */
export function Services() {
  return (
    <Section id="services" num={SERVICES.num} label={SERVICES.label} title={SERVICES.title}>
      <div className="lx-rows lx-swipe">
        {SERVICES.rows.map((row) => (
          <div key={row.service} className="lx-row" data-rv="">
            <h3 className="lx-h3">{row.service}</h3>
            <p className="lx-text">
              <T>{row.text}</T>
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
