import { createFileRoute, Link } from "@tanstack/react-router";
import { IaPage } from "@/components/ia/Shell";
import { SHELL } from "@/content/ia/shell";
import { SITE } from "@/content/ia/site";
import { pageMeta, jsonLd, webPage, breadcrumbs } from "@/lib/seo";

const SEO = {
  path: "/mentions-legales",
  title: "Mentions légales | LX Studio",
  description:
    "Mentions légales de LX Studio, installation d'intelligence artificielle sur site à Bassecourt, Jura. Éditeur, hébergement, protection des données.",
} as const;

export const Route = createFileRoute("/mentions-legales")({
  head: () => {
    const { meta, links } = pageMeta(SEO);
    return {
      meta: [...meta, { name: "robots", content: "noindex, follow" }],
      links,
      scripts: [
        jsonLd([
          webPage(SEO, { breadcrumb: true }),
          breadcrumbs(
            [
              { name: "Accueil", path: "/" },
              { name: "Mentions légales", path: "/mentions-legales" },
            ],
            SEO.path,
          ),
        ]),
      ],
    };
  },
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <IaPage shell={SHELL}>
      <section className="lx-legal">
        <div className="lx-container">
          <article className="lx-article">
            <h1>Mentions légales</h1>
            <p className="lx-meta">Dernière mise à jour : 30.11.2026</p>

            <h2>Éditeur du site</h2>
            <p>
              <strong>LX Studio</strong>
              <br />
              Raison individuelle, {SITE.founder}
              <br />
              {SITE.address.street ? `${SITE.address.street}, ` : ""}
              {SITE.address.zip} {SITE.address.city}, {SITE.address.country}
              <br />
              Téléphone : <a href={SITE.phoneHref}>{SITE.phone}</a>
              <br />
              E-mail : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
            <p>
              Numéro IDE : {SITE.ide}
              <br />
              {SITE.vat}
            </p>

            <h2>Hébergement</h2>
            <p>
              Ce site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723,
              États-Unis.
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              L'ensemble du contenu de ce site (textes, illustrations, structure) est la propriété
              de LX Studio. Toute reproduction, même partielle, sans autorisation écrite préalable
              est interdite.
            </p>

            <h2>Responsabilité</h2>
            <p>
              LX Studio s'efforce d'assurer l'exactitude des informations publiées sur ce site. Ce
              qui est fixé au cas par cas (devis, installation) est présenté comme tel et ne
              constitue pas un engagement avant signature. Les informations juridiques publiées ne
              sont pas un avis juridique.
            </p>
            <p>
              Les liens vers d'autres sites sont fournis à titre d'information. LX Studio n'est pas
              responsable de leur contenu.
            </p>

            <h2>Protection des données</h2>
            <p>
              Le traitement des données personnelles collectées par ce site est décrit dans la{" "}
              <Link to="/politique-de-confidentialite">politique de confidentialité</Link>. Il est
              conçu pour respecter la loi fédérale sur la protection des données (LPD), en vigueur
              depuis le 1er septembre 2023.
            </p>

            <h2>Droit applicable</h2>
            <p>
              Ce site et ses mentions légales sont soumis au droit suisse. For : {SITE.address.city}
              , canton du {SITE.address.region}.
            </p>
          </article>
        </div>
      </section>
    </IaPage>
  );
}
