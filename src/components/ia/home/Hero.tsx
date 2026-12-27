import { ArrowRight, ShieldCheck } from "lucide-react";
import { HERO, home } from "@/content/home";
import { bookingHref } from "@/content/ia/site";
import { Ciel } from "../Ciel";
import { T, vars } from "../text";
import { Verre } from "../verre/Verre";
import { Clients } from "./Clients";

/**
 * Bloc 1. L'aube, deux objets en verre, le titre en très grand, puis les
 * clients au bas de l'écran : la promesse et la preuve dans le premier regard.
 * Le titre monte par une animation CSS, sans attendre le script.
 */
export function Hero() {
  return (
    <section className="lx-hero" aria-labelledby="hero-titre">
      <Ciel lueurs={["aube-feu", "aube-peche", "aube-pourpre"]} lazy={false} />
      <Verre forme="x" className="is-a" />
      <Verre forme="anneau" className="is-b" />
      <div className="lx-container lx-hero-in">
        <p className="lx-pastille lx-hero-label">{HERO.label}</p>
        <h1 id="hero-titre" className="lx-hero-titre">
          {HERO.title.map((line, i) => (
            <span key={i} className="lx-hero-ligne">
              <span style={vars({ "--i": i })}>
                {line.map((part) =>
                  part.tone ? (
                    <span key={part.text} className={`is-${part.tone}`}>
                      {part.text}
                    </span>
                  ) : (
                    part.text
                  ),
                )}
              </span>
              {/* Une espace entre les lignes : le titre se lit d'une traite hors écran. */}{" "}
            </span>
          ))}
        </h1>
        <p className="lx-hero-sub">
          <T>{HERO.sub}</T>
        </p>
        <a className="lx-btn" href={bookingHref()}>
          {HERO.primary}
          <ArrowRight className="lx-fleche" aria-hidden="true" size={20} strokeWidth={2.25} />
        </a>
        {home.garantieActive ? (
          <p className="lx-hero-promesse">
            <ShieldCheck aria-hidden="true" size={19} strokeWidth={2.25} />
            <T>{HERO.promise}</T>
          </p>
        ) : null}
      </div>
      <Clients />
    </section>
  );
}
