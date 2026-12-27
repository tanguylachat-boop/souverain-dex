import { DEVENIR } from "@/content/home";
import { SourceLink } from "../ds";
import { Mots, T, nb, vars } from "../text";

/**
 * Bloc 3. « Vous devenez l'entreprise... » : chaque carte termine la phrase.
 * Sur téléphone, les cartes s'empilent en défilant (sticky) ; dès 768px, elles
 * tiennent en deux rangées. Le chiffre d'une carte cite toujours sa source. Ce
 * que fait LX Studio vient après, pour ne pas couper la phrase.
 */
export function Devenir() {
  return (
    <section id="devenir" className="lx-section" aria-labelledby="devenir-titre">
      <div className="lx-container">
        <h2 id="devenir-titre" className="lx-h2 lx-mots" data-rv="">
          <Mots>{DEVENIR.title}</Mots>
        </h2>
        <ul className="lx-dev-cartes">
          {DEVENIR.cards.map((card, i) => (
            <li key={card.title} className="lx-dev-carte" style={vars({ "--i": i })}>
              <img
                className="lx-dev-objet"
                src={`/visuels/objets/${card.objet}.webp`}
                alt=""
                width={720}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <h3 className="lx-h3">{nb(card.title)}</h3>
              <p className="lx-dev-texte">
                <T>{card.text}</T>
              </p>
              {"stat" in card ? (
                <p className={`lx-dev-chiffre${card.stat.figure.length > 7 ? " is-long" : ""}`}>
                  <strong data-compte="">{card.stat.figure}</strong>
                  <span>
                    <T>{card.stat.text}</T>
                  </span>
                  <SourceLink href={card.stat.href}>{card.stat.source}</SourceLink>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="lx-dev-comment" data-rv="">
          <T>{DEVENIR.lede}</T>
        </p>
      </div>
    </section>
  );
}
