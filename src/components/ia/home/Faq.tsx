import { FAQ, faqEntries } from "@/content/home";
import { Mots, T } from "../text";

/** Bloc 9. Des <details> natifs, qui s'ouvrent en douceur là où le navigateur sait le faire. */
export function Faq() {
  return (
    <section id="faq" className="lx-section" aria-labelledby="faq-titre">
      <div className="lx-container">
        <h2 id="faq-titre" className="lx-h2 lx-mots" data-rv="">
          <Mots>{FAQ.title}</Mots>
        </h2>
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
      </div>
    </section>
  );
}
