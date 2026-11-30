import { HERO } from "@/content/home";
import { bookingHref } from "@/content/ia/site";
import { VISUAL_SIZES, Visual } from "../ds";
import { T } from "../text";

/**
 * Bloc 1. Texte sur 7 colonnes, visuel 4:5 sur 5 colonnes ; en mobile le
 * texte passe en premier. Rien n'y est révélé au défilement : le titre, le
 * sous-titre et le bouton sont lisibles dès le premier affichage.
 */
export function Hero() {
  return (
    <section className="lx-hero" aria-labelledby="hero-titre">
      <div className="lx-container lx-grid">
        <div className="lx-hero-text">
          <p className="lx-label lx-hero-label">{HERO.label}</p>
          <h1 id="hero-titre" className="lx-h1 lx-hero-title">
            <T>{HERO.title}</T>
          </h1>
          <p className="lx-text lx-hero-sub">
            <T>{HERO.sub}</T>
          </p>
          <div className="lx-hero-actions">
            <a className="lx-btn" href={bookingHref()}>
              {HERO.primary}
            </a>
            <a className="lx-link" href="#etudes-de-cas">
              {HERO.secondary}
            </a>
          </div>
        </div>
        <Visual
          className="lx-hero-visual"
          file={HERO.visual.file}
          alt={HERO.visual.alt}
          ratio="4x5"
          sizes={VISUAL_SIZES.hero}
          eager
        />
      </div>
    </section>
  );
}
