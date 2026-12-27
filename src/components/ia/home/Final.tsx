import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { FINAL } from "@/content/home";
import { SITE, bookingHref } from "@/content/ia/site";
import { Mots, T } from "../text";

/** Le sceau : le nom et le lieu tournent autour du X de verre. */
function Sceau() {
  const id = useId();
  return (
    <div className="lx-sceau" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <path
          id={id}
          d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
          fill="none"
          stroke="none"
        />
        <text>
          <textPath href={`#${id}`} textLength="236" lengthAdjust="spacing">
            {FINAL.badge}
          </textPath>
        </text>
      </svg>
      <img
        src="/visuels/objets/verre-x-400.webp"
        alt=""
        width={400}
        height={400}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

/** Bloc 10. L'appel final : réserver, ou écrire et appeler directement. */
export function Final() {
  return (
    <section id="diagnostic" className="lx-final" aria-labelledby="diagnostic-titre">
      <div className="lx-final-carte" data-rv="">
        <Sceau />
        <h2 id="diagnostic-titre" className="lx-h2 lx-mots" data-rv="">
          {FINAL.title.map((sentence) => (
            <span key={sentence} className="lx-final-phrase">
              <Mots>{sentence}</Mots>{" "}
            </span>
          ))}
        </h2>
        <p className="lx-final-sub">
          <T>{FINAL.sub}</T>
        </p>
        <a className="lx-btn is-light" href={bookingHref()}>
          {FINAL.primary}
          <ArrowRight className="lx-fleche" aria-hidden="true" size={20} strokeWidth={2.25} />
        </a>
        <p className="lx-final-ou">
          <span>{FINAL.or}</span>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <p className="lx-final-note">{FINAL.note}</p>
      </div>
    </section>
  );
}
