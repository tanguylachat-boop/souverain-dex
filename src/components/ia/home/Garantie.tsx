import { ArrowRight } from "lucide-react";
import { GARANTIE, home } from "@/content/home";
import { bookingHref } from "@/content/ia/site";
import { Ciel } from "../Ciel";
import { Mots, T } from "../text";
import { Verre } from "../verre/Verre";

/**
 * Bloc 4. La promesse la plus forte : l'anneau de verre, 90 jours qui
 * montent, l'engagement en toutes lettres. `garantieActive: false` retire le
 * bloc ; une capacité ou une prochaine place non renseignée masque sa phrase.
 */
export function Garantie() {
  if (!home.garantieActive) return null;
  const capacity = [
    home.capaciteMensuelle !== null ? GARANTIE.capacity(home.capaciteMensuelle) : "",
    home.prochainePlace ? GARANTIE.nextSlot(home.prochainePlace) : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <section id="engagement" className="lx-nuit lx-gar" aria-labelledby="engagement-titre">
      <Ciel lueurs={["braise"]} />
      <div className="lx-container">
        <div className="lx-gar-anneau" aria-hidden="true">
          <Verre forme="face" sizes="(min-width: 768px) 640px, 430px" />
          <p className="lx-gar-chiffre">
            <span className="is-nombre" data-compte="">
              {GARANTIE.figure}
            </span>
            <span className="is-unite">{GARANTIE.unit}</span>
          </p>
        </div>
        <h2 id="engagement-titre" className="lx-h2 lx-mots" data-rv="">
          <Mots>{GARANTIE.title}</Mots>
        </h2>
        <p className="lx-gar-texte" data-rv="">
          <T>{GARANTIE.text}</T>
        </p>
        {capacity ? (
          <p className="lx-gar-texte">
            <T>{capacity}</T>
          </p>
        ) : null}
        <a className="lx-btn" href={bookingHref()}>
          {GARANTIE.cta}
          <ArrowRight className="lx-fleche" aria-hidden="true" size={20} strokeWidth={2.25} />
        </a>
      </div>
    </section>
  );
}
