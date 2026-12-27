import { Check } from "lucide-react";
import type { Resource } from "@/content/ia/ressources";
import { Section } from "./ds";
import { T } from "./text";
import { L, fmtDate, useContent } from "./lang";

/** Le numéro décoratif d'une ligne : 01, 02, 03... */
const lineNum = (index: number) => String(index + 1).padStart(2, "0");

/* --------------------------------------------------------------------------
 * La démo (accueil anglais, en attendant sa traduction) : la vidéo native,
 * rien ne se charge avant le clic sur lecture, et son texte replié dessous.
 * ------------------------------------------------------------------------ */
export function Demo() {
  const { home } = useContent();
  const { DEMO } = home;
  return (
    <Section id="demo" label={DEMO.eyebrow} title={DEMO.title} lede={DEMO.text}>
      <div className="lx-demo" data-rv="">
        <video
          className="lx-video"
          controls
          preload="none"
          playsInline
          poster={DEMO.poster}
          aria-label={DEMO.title}
        >
          <source src={DEMO.webm} type="video/webm" />
          <source src={DEMO.mp4} type="video/mp4" />
        </video>
        <details className="lx-transcript">
          <summary>
            <span>{DEMO.transcriptLabel}</span>
          </summary>
          <ol>
            {DEMO.chapters.map((c) => (
              <li key={c.time}>
                <span className="lx-label">{c.time}</span>
                <p>
                  <strong>{c.title}</strong> {c.text}
                </p>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </Section>
  );
}

/** Les faits sous le premier écran de l'accueil anglais, en pastilles cochées. */
export function FactsBand({ items }: { items: ReadonlyArray<string> }) {
  return (
    <div className="lx-container">
      <ul className="lx-facts">
        {items.map((item) => (
          <li key={item}>
            <Check aria-hidden="true" size={16} strokeWidth={3} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * Le problème : lignes numérotées séparées par des filets.
 * ------------------------------------------------------------------------ */
export function Problem({ title, blocks }: { title?: string; blocks?: readonly string[] }) {
  const { home } = useContent();
  const { PROBLEM } = home;
  const items = blocks ?? PROBLEM.blocks;
  return (
    <Section id="probleme" label={PROBLEM.eyebrow} title={title ?? PROBLEM.title}>
      <ol className="lx-lines">
        {items.map((text, i) => (
          <li key={text} data-rv="" data-num={lineNum(i)}>
            <span>
              <T>{text}</T>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* --------------------------------------------------------------------------
 * Lignes numérotées : la méthode, ce que le système fait. Le titre en H3
 * à gauche, le texte à droite, des filets entre les lignes.
 * ------------------------------------------------------------------------ */
export function Rows({
  id,
  eyebrow,
  title,
  lede,
  items,
  note,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  items: ReadonlyArray<{ title: string; meta?: string; text: string }>;
  note?: string;
}) {
  return (
    <Section id={id} label={eyebrow} title={title} lede={lede ? <T>{lede}</T> : null}>
      <div className="lx-rows">
        {items.map((item, i) => (
          <div key={item.title} className="lx-row" data-rv="">
            <div className="lx-row-head" data-num={lineNum(i)}>
              <h3 className="lx-h3">{item.title}</h3>
              {item.meta ? <p className="lx-label lx-row-meta">{item.meta}</p> : null}
            </div>
            <p className="lx-text">
              <T>{item.text}</T>
            </p>
          </div>
        ))}
      </div>
      {note ? (
        <p className="lx-text lx-after-rows" data-rv="">
          <T>{note}</T>
        </p>
      ) : null}
    </Section>
  );
}

/* --------------------------------------------------------------------------
 * La différence : un tableau à trois colonnes, des filets entre les lignes.
 * En mobile, chaque ligne s'empile et chaque cellule rappelle sa colonne.
 * ------------------------------------------------------------------------ */
export function Difference({
  eyebrow,
  title,
  columns,
  rows,
}: {
  eyebrow: string;
  title: string;
  columns: ReadonlyArray<string>;
  rows: ReadonlyArray<{ label: string; generic: string; lx: string }>;
}) {
  const [generic = "", lx = ""] = columns;
  return (
    <Section id="difference" label={eyebrow} title={title}>
      <div className="lx-compare" role="table" aria-label={`${generic} / ${lx}`}>
        <div className="lx-compare-row is-head" role="row">
          <span className="lx-compare-cell" role="columnheader" />
          <span className="lx-compare-cell lx-label" role="columnheader">
            {generic}
          </span>
          <span className="lx-compare-cell lx-label" role="columnheader">
            {lx}
          </span>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="lx-compare-row" role="row" data-rv="">
            <span className="lx-compare-cell lx-compare-label" role="rowheader">
              {r.label}
            </span>
            <span className="lx-compare-cell" role="cell" data-col={generic}>
              {r.generic}
            </span>
            <span className="lx-compare-cell is-lx" role="cell" data-col={lx}>
              {r.lx}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------------------
 * Par métier (accueil anglais) : trois lignes, chacune vers sa page.
 * ------------------------------------------------------------------------ */
export function Sectors() {
  const { home } = useContent();
  const { SECTORS } = home;
  return (
    <Section id="secteurs" label={SECTORS.eyebrow} title={SECTORS.title}>
      <ul className="lx-sectors">
        {SECTORS.cards.map((card) => (
          <li key={card.to} data-rv="">
            <p className="lx-label">{card.kicker}</p>
            <h3 className="lx-h3">{card.title}</h3>
            <L to={card.to} className="lx-link">
              {card.cta} →
            </L>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* --------------------------------------------------------------------------
 * Articles : une liste entre filets, deux colonnes en desktop.
 * ------------------------------------------------------------------------ */
export function Posts({
  id = "posts",
  eyebrow,
  title,
  items,
  cta,
  limit,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  items: ReadonlyArray<Resource>;
  cta?: { label: string; to: string };
  limit?: number;
}) {
  const { ui } = useContent();
  const list = limit ? items.slice(0, limit) : items;
  return (
    <Section
      id={id}
      label={eyebrow}
      title={title}
      aside={
        cta ? (
          <L to={cta.to} className="lx-link">
            {cta.label} →
          </L>
        ) : undefined
      }
    >
      <ul className="lx-posts">
        {list.map((r) => (
          <li key={r.slug} data-rv="">
            <p className="lx-label">{r.tag}</p>
            <h3 className="lx-h3 lx-post-title">
              <L to={ui.resourcePath(r.slug)}>{r.title}</L>
            </h3>
            <p className="lx-text">{r.summary}</p>
            <p className="lx-meta">
              {fmtDate(r.published)} · {r.readingMinutes} {ui.readingMinutes}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
