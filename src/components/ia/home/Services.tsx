import { useId, useRef, useState, type KeyboardEvent } from "react";
import { SERVICES } from "@/content/home";
import { Section } from "../ds";
import { T } from "../text";

/**
 * Bloc 4. Le schéma de ce que nous installons, en trois étapes reliées par une
 * flèche : vos outils, la mémoire d'entreprise qui en garde ce que sait votre
 * entreprise, puis un agent par service, qu'on choisit avec les onglets
 * (onglets ARIA : flèches, Début et Fin au clavier). Les cinq panneaux sont
 * rendus côté serveur ; seuls les inactifs portent `hidden`. Étapes empilées
 * en mobile, de gauche à droite dès 1024px.
 */
export function Services() {
  const { architecture, rows } = SERVICES;
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const base = useId();

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = rows.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <Section id="services" num={SERVICES.num} label={SERVICES.label} title={SERVICES.title}>
      <div className="lx-archi" data-rv="">
        <div className="lx-archi-step">
          <p className="lx-label" data-num="1">
            {architecture.sources.label}
          </p>
          <ul className="lx-archi-tools">
            {architecture.sources.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="lx-archi-note">
            <T>{architecture.sources.text}</T>
          </p>
        </div>
        <div className="lx-archi-step lx-archi-memory">
          <p className="lx-label" data-num="2">
            {architecture.memory.label}
          </p>
          <p className="lx-archi-memory-text">
            <T>{architecture.memory.text}</T>
          </p>
        </div>
        <div className="lx-archi-step lx-archi-agents">
          <p className="lx-label" data-num="3" id={`${base}-agents`}>
            {architecture.agents.label}
          </p>
          <div className="lx-archi-tabs" role="tablist" aria-labelledby={`${base}-agents`}>
            {rows.map((row, i) => (
              <button
                key={row.service}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${base}-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                className="lx-archi-tab"
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
              >
                {row.service}
              </button>
            ))}
          </div>
          {rows.map((row, i) => (
            <div
              key={row.service}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              hidden={i !== active}
              className="lx-archi-panel"
            >
              <h3 className="lx-h3">{row.service}</h3>
              <p className="lx-text">
                <T>{row.text}</T>
              </p>
            </div>
          ))}
        </div>
      </div>
      <p className="lx-archi-decision" data-rv="">
        <T>{architecture.decision}</T>
      </p>
    </Section>
  );
}
