import { FAITS } from "@/content/home";
import { FactsBand } from "../ds";

/** Bloc 2. Quatre faits sur une ligne, deux par deux en mobile, séparés par des filets verticaux. */
export function Faits() {
  return <FactsBand items={FAITS} />;
}
