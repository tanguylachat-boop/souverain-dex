import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  CalendarDays,
  Cpu,
  Database,
  FileText,
  LayoutGrid,
  Lock,
  Mail,
  Network,
  Plug,
  Receipt,
  Sheet,
  User,
  Users,
} from "lucide-react";
import { SERVICES } from "@/content/home";
import { Section } from "../ds";
import { num } from "./num";
import { T } from "../text";

const ICONS = {
  erp: LayoutGrid,
  compta: Receipt,
  crm: Users,
  mail: Mail,
  agenda: CalendarDays,
  docs: FileText,
  db: Database,
  sheet: Sheet,
} as const;

/** Durée d'un agent pendant la visite guidée. */
const TOUR_MS = 3500;

/** Les flux entre deux couches : des points qui circulent vers la couche suivante. */
function Flow({ k }: { k: number }) {
  return (
    <div className="lx-arch-link" aria-hidden="true" style={{ "--k": k } as CSSProperties}>
      <span className="lx-arch-flow" />
    </div>
  );
}

/** La mémoire en train d'indexer : 24 blocs qui s'allument tour à tour. */
function Chunks() {
  return (
    <div className="lx-arch-chunks" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} style={{ "--i": (i * 7) % 24 } as CSSProperties} />
      ))}
    </div>
  );
}

/**
 * Bloc 4. L'architecture sur un panneau encre, en quatre couches reliées par
 * des flux animés : vos logiciels, le cœur (modèle, mémoire d'entreprise,
 * orchestrateur), un agent par service, vos équipes et leurs accès. Puis six
 * raisons, en cartes à faire glisser sur mobile.
 *
 * Les agents sont des onglets ARIA (flèches, Début et Fin). Tant que personne
 * n'en a choisi un, une visite guidée passe de l'un à l'autre toutes les
 * 3,5 s, seulement quand le schéma est à l'écran et jamais avec le mouvement
 * réduit. Les cinq panneaux sont rendus côté serveur ; les inactifs portent
 * `hidden`.
 */
export function Services() {
  const { architecture, rows, values } = SERVICES;
  const [active, setActive] = useState(0);
  const [tour, setTour] = useState(true);
  const scheme = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const base = useId();

  useEffect(() => {
    const el = scheme.current;
    if (!tour || !el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry?.isIntersecting) {
          timer = window.setInterval(() => setActive((i) => (i + 1) % rows.length), TOUR_MS);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [tour, rows.length]);

  function choose(i: number) {
    setTour(false);
    setActive(i);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = rows.length - 1;
    const next = active === last ? 0 : active + 1;
    const previous = active === 0 ? last : active - 1;
    const moves: Record<string, number> = {
      ArrowRight: next,
      ArrowDown: next,
      ArrowLeft: previous,
      ArrowUp: previous,
      Home: 0,
      End: last,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    choose(target);
    tabs.current[target]?.focus();
  }

  return (
    <Section
      id="services"
      num={SERVICES.num}
      label={SERVICES.label}
      title={SERVICES.title}
      lede={SERVICES.lede}
    >
      <div className="lx-arch" ref={scheme} data-rv="">
        <div className="lx-arch-col" style={{ "--k": 0 } as CSSProperties}>
          <p className="lx-arch-title">{architecture.sources.label}</p>
          <ul className="lx-arch-tools">
            {architecture.sources.items.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <li key={item.name}>
                  <Icon aria-hidden="true" size={18} strokeWidth={1.5} />
                  {item.name}
                </li>
              );
            })}
          </ul>
          <p className="lx-arch-caption">
            <Plug aria-hidden="true" size={16} strokeWidth={1.5} />
            <span>
              <T>{architecture.sources.connectors}</T>
            </span>
          </p>
        </div>

        <Flow k={1} />

        <div className="lx-arch-col" style={{ "--k": 2 } as CSSProperties}>
          <p className="lx-arch-title">{architecture.core.label}</p>
          <p className="lx-arch-chip">
            <Cpu aria-hidden="true" size={18} strokeWidth={1.5} />
            <T>{architecture.core.model}</T>
          </p>
          <div className="lx-arch-memory">
            <p className="lx-arch-memory-name">
              {architecture.core.memory}
              <span className="lx-arch-tag">{architecture.core.memoryTag}</span>
            </p>
            <Chunks />
            <p className="lx-arch-memory-text">
              <T>{architecture.core.memoryText}</T>
            </p>
          </div>
          <p className="lx-arch-chip">
            <Network aria-hidden="true" size={18} strokeWidth={1.5} />
            <T>{architecture.core.orchestrator}</T>
          </p>
        </div>

        <Flow k={3} />

        <div className="lx-arch-col" style={{ "--k": 4 } as CSSProperties}>
          <p className="lx-arch-title" id={`${base}-agents`}>
            {architecture.agents.label}
          </p>
          <div className="lx-arch-tabs" role="tablist" aria-labelledby={`${base}-agents`}>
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
                className="lx-arch-tab"
                data-audit={row.service === "Audit" ? "" : undefined}
                onClick={() => choose(i)}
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
              className="lx-arch-panel"
            >
              <h3 className="lx-h3">{row.service}</h3>
              <p>
                <T>{row.text}</T>
              </p>
            </div>
          ))}
        </div>

        <Flow k={5} />

        <div className="lx-arch-col" style={{ "--k": 6 } as CSSProperties}>
          <p className="lx-arch-title">{architecture.team.label}</p>
          <ul className="lx-arch-people">
            {architecture.team.people.map((person) => (
              <li key={person.role}>
                <span className="lx-arch-person">
                  <User aria-hidden="true" size={16} strokeWidth={1.5} />
                  {person.role}
                </span>
                <span className="lx-arch-access">
                  <Lock aria-hidden="true" size={13} strokeWidth={1.75} />
                  {architecture.team.accessLabel} : {person.access}
                </span>
              </li>
            ))}
          </ul>
          <p className="lx-arch-caption">
            <span>
              <T>{architecture.team.text}</T>
            </span>
          </p>
        </div>
      </div>

      <ul className="lx-arch-values lx-swipe">
        {values.map((value, i) => (
          <li key={value.title} data-rv="">
            <p className="lx-arch-value-num">{num(i)}</p>
            <h3 className="lx-h3">{value.title}</h3>
            <p className="lx-text">
              <T>{value.text}</T>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
