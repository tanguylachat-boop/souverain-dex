import { ENGAGEMENT, home } from "@/content/home";
import { bookingHref } from "@/content/ia/site";
import { Section } from "../ds";
import { T } from "../text";

/**
 * Bloc 9, section sombre. À gauche ce qui est compris, à droite l'encadré
 * de la garantie avec la ligne de capacité et le bouton clair. Une valeur
 * absente dans `home` masque sa phrase ; `garantieActive: false` retire
 * l'encadré et garde le bouton.
 */
export function Engagement() {
  const capacity = [
    home.capaciteMensuelle !== null ? ENGAGEMENT.capacity(home.capaciteMensuelle) : "",
    home.prochainePlace ? ENGAGEMENT.nextSlot(home.prochainePlace) : "",
  ]
    .filter(Boolean)
    .join(" ");
  const action = (
    <>
      {capacity ? (
        <p className="lx-offer-capacity">
          <T>{capacity}</T>
        </p>
      ) : null}
      <a className="lx-btn is-light" href={bookingHref()}>
        {ENGAGEMENT.cta}
      </a>
    </>
  );
  return (
    <Section
      id="engagement"
      dark
      num={ENGAGEMENT.num}
      label={ENGAGEMENT.label}
      title={ENGAGEMENT.title}
    >
      <div className="lx-offer">
        <div className="lx-offer-list" data-rv="">
          <h3 className="lx-h3">{ENGAGEMENT.includedTitle}</h3>
          <ul>
            {ENGAGEMENT.included.map((item) => (
              <li key={item}>
                <T>{item}</T>
              </li>
            ))}
          </ul>
        </div>
        {home.garantieActive ? (
          <div className="lx-offer-box" data-rv="">
            <h3 className="lx-h3">{ENGAGEMENT.guarantee.title}</h3>
            <p>
              <T>{ENGAGEMENT.guarantee.text}</T>
            </p>
            {action}
          </div>
        ) : (
          <div className="lx-offer-side" data-rv="">
            {action}
          </div>
        )}
      </div>
    </Section>
  );
}
