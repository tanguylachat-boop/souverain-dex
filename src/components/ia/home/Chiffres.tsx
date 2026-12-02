import { CHIFFRES } from "@/content/home";
import { Section, SourceLink } from "../ds";
import { T } from "../text";

/** Bloc 7. Trois colonnes : le chiffre clé, une phrase, la source en étiquette avec son lien. */
export function Chiffres() {
  return (
    <Section id="contexte" num={CHIFFRES.num} label={CHIFFRES.label} title={CHIFFRES.title}>
      <ul className="lx-figures lx-swipe">
        {CHIFFRES.items.map((item) => (
          <li key={item.href} data-rv="">
            <p className="lx-figure">{item.figure}</p>
            <p className="lx-figures-text">
              <T>{item.text}</T>
            </p>
            <p className="lx-label lx-figures-source">
              <SourceLink href={item.href}>{item.source}</SourceLink>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
