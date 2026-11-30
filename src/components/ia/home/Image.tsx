import { IMAGE } from "@/content/home";
import { T } from "../text";

/** Bloc 5. Pleine largeur, fond encre, une seule phrase en serif taille H2 sur 9 colonnes. */
export function Image() {
  return (
    <div className="lx-dark lx-statement">
      <div className="lx-container lx-grid">
        <p className="lx-statement-text" data-rv="">
          <T>{IMAGE}</T>
        </p>
      </div>
    </div>
  );
}
