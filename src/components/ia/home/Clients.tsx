import { CLIENTS } from "@/content/home";

type Client = (typeof CLIENTS.items)[number];

/** Le logo du client, ou son nom en capitales quand il n'a pas fourni de logo. */
function ClientMark({ client }: { client: Client }) {
  return "logo" in client ? (
    <img
      className="lx-client-logo"
      src={`/logos/clients/${client.logo.file}`}
      alt={client.name}
      width={client.logo.width}
      height={client.logo.height}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <span className="lx-client-name">{client.name}</span>
  );
}

/**
 * Le bandeau des clients, sous le premier écran. Les logos défilent en
 * boucle : la liste est doublée et la copie est masquée aux lecteurs d'écran.
 * Le survol met en pause ; avec le mouvement réduit, la liste est posée, sans
 * défilement.
 */
export function Clients() {
  return (
    <section className="lx-clients" aria-labelledby="clients-titre">
      <div className="lx-container">
        <h2 id="clients-titre" className="lx-label lx-clients-label">
          {CLIENTS.label}
        </h2>
      </div>
      <div className="lx-marquee">
        <ul className="lx-marquee-track">
          {CLIENTS.items.map((client) => (
            <li key={client.name}>
              <ClientMark client={client} />
            </li>
          ))}
          {CLIENTS.items.map((client) => (
            <li key={`${client.name}-copie`} className="lx-marquee-copy" aria-hidden="true">
              <ClientMark client={client} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
