import { SECURITE } from "@/content/home";
import { L } from "../lang";
import { Section, Visual } from "../ds";

/** Bloc 10. Le texte et le visuel 3:2, puis trois lignes séparées par des filets et le lien vers /securite. */
export function Securite() {
  return (
    <Section id="securite" num={SECURITE.num} label={SECURITE.label} title={SECURITE.title}>
      <div className="lx-security">
        <p className="lx-text lx-security-text" data-rv="">
          {SECURITE.text}
        </p>
        <Visual
          className="lx-security-visual"
          file={SECURITE.visual.file}
          alt={SECURITE.visual.alt}
          ratio="3x2"
        />
      </div>
      <div className="lx-rows">
        {SECURITE.rows.map((row) => (
          <div key={row.title} className="lx-row" data-rv="">
            <h3 className="lx-h3">{row.title}</h3>
            <p className="lx-text">{row.text}</p>
          </div>
        ))}
      </div>
      <p className="lx-after-rows" data-rv="">
        <L to={SECURITE.link.to} className="lx-link">
          {SECURITE.link.label}
        </L>
      </p>
    </Section>
  );
}
