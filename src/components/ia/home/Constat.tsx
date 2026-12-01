import { CONSTAT } from "@/content/home";
import { Section } from "../ds";
import { num } from "./num";
import { T } from "../text";

/** Bloc 3. Trois lignes numérotées, séparées par des filets. */
export function Constat() {
  return (
    <Section id="constat" num={CONSTAT.num} label={CONSTAT.label} title={CONSTAT.title}>
      <ol className="lx-lines">
        {CONSTAT.lines.map((line, i) => (
          <li key={line} data-rv="" data-num={num(i)}>
            <span>
              <T>{line}</T>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
