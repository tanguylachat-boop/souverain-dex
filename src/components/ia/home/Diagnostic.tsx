import { DIAGNOSTIC } from "@/content/home";
import { ContactForm } from "../forms";
import { Section } from "../ds";

/** Bloc 13. Le titre, la ligne de réponse, puis le formulaire de diagnostic existant. */
export function Diagnostic() {
  return (
    <Section id="diagnostic" num={DIAGNOSTIC.num} label={DIAGNOSTIC.label} title={DIAGNOSTIC.title}>
      <p className="lx-text lx-sec-sub">{DIAGNOSTIC.sub}</p>
      <div className="lx-form-wrap">
        <ContactForm text={DIAGNOSTIC.form} />
      </div>
    </Section>
  );
}
