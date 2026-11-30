import { FAITS } from "@/content/home";

/** Bloc 2. Quatre faits sur une ligne, deux par deux en mobile, séparés par des filets verticaux. */
export function Faits() {
  return (
    <div className="lx-facts">
      <div className="lx-container">
        <ul className="lx-facts-list">
          {FAITS.map((fait) => (
            <li key={fait}>{fait}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
