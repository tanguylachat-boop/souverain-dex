import { FAQ, faqEntries } from "@/content/home";
import { Section } from "../ds";
import { T } from "../text";

/** Bloc 12. Des <details> natifs séparés par des filets ; l'étiquette tient lieu de titre. */
export function Faq() {
  return (
    <Section id="faq" num={FAQ.num} label={FAQ.label} labelIsHeading>
      <div className="lx-faq">
        {faqEntries().map((entry) => (
          <details key={entry.q} className="lx-faq-item" data-rv="">
            <summary>
              <span>
                <T>{entry.q}</T>
              </span>
            </summary>
            <p className="lx-text">
              <T>{entry.a}</T>
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
