import { CLIENTS } from "@/content/home";

type Client = (typeof CLIENTS.items)[number];

/** Le logo du client, ou son nom quand il n'a pas fourni de logo. */
function ClientMark({ client }: { client: Client }) {
  return "logo" in client ? (
    <img
      className={`lx-client-logo${"color" in client.logo ? " is-color" : ""}`}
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
 * Le bandeau des clients, au bas du premier écran. Les logos défilent en
 * boucle : la liste est doublée et la copie est masquée aux lecteurs d'écran.
 * Le survol met en pause ; avec le mouvement réduit, la liste est posée, sans
 * défilement.
 */
export function Clients() {
  return (
    <div className="lx-clients">
      <h2 className="lx-label lx-clients-label">{CLIENTS.label}</h2>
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
    </div>
  );
}
