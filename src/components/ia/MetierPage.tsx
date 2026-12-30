import type { Metier } from "@/content/ia/metiers";
import { langOf } from "@/content/ia/lang";
import type { BlocsContent, ShellContent } from "@/content/ia/shape";
import { IaPage } from "./Shell";
import { PageHero } from "./PageHero";
import { Problem, Rows, Difference } from "./sections";
import { CtaPanel, DossierCard, DossierButton } from "./forms";
import { Faq } from "./Faq";
import {
  pageMeta,
  jsonLd,
  webPage,
  faqSchema,
  breadcrumbs,
  ogImage,
  CRUMBS,
  SITE_URL,
} from "@/lib/seo";

const SERVICE_TYPE = {
  fr: "Intelligence artificielle installée sur site",
  en: "On-premise artificial intelligence, installed on site",
} as const;

/** Les balises d'une page métier : titre, description, image, graphe. La langue vient du chemin. */
export function metierHead(metier: Metier) {
  const lang = langOf(metier.path);
  const seo = {
    path: metier.path,
    ...metier.seo,
    image: ogImage(lang === "en" ? `en/${metier.slug}` : metier.slug),
  };
  const { meta, links } = pageMeta(seo);
  const name = metier.seo.title.split(" | ")[0];
  return {
    meta,
    links,
    scripts: [
      jsonLd([
        {
          ...webPage(seo, { breadcrumb: true }),
          mainEntity: { "@id": `${SITE_URL}${metier.path}#service` },
        },
        faqSchema(metier.path, metier.faq),
        breadcrumbs(
          [CRUMBS[lang].home, { name: metier.hero.eyebrow.split(" · ")[0], path: metier.path }],
          metier.path,
        ),
        {
          "@type": "Service",
          "@id": `${SITE_URL}${metier.path}#service`,
          name,
          serviceType: SERVICE_TYPE[lang],
          description: metier.seo.description,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Country", name: "Switzerland" },
          url: `${SITE_URL}${metier.path}`,
        },
      ]),
    ],
  };
}

/**
 * Le gabarit commun aux pages métier, du premier écran au formulaire,
 * dans le système de l'accueil. Les textes restent ceux de chaque page.
 */
export function MetierPage({
  shell,
  blocs,
  metier,
}: {
  shell: ShellContent;
  blocs: BlocsContent;
  metier: Metier;
}) {
  const { INTITULES, FORM, SECURITE_DOSSIER } = blocs;
  return (
    <IaPage shell={shell}>
      <PageHero eyebrow={metier.hero.eyebrow} title={metier.hero.title} sub={metier.hero.sub}>
        <a className="lx-btn" href={shell.site.bookingHref()}>
          {INTITULES.booking}
        </a>
        {metier.dossier ? <DossierButton label={SECURITE_DOSSIER.button} local /> : null}
      </PageHero>
      <Rows
        id="taches"
        eyebrow={metier.tasks.eyebrow}
        title={metier.tasks.title}
        items={metier.tasks.items}
      />
      <Problem
        eyebrow={INTITULES.problem}
        title={metier.problem.title}
        blocks={metier.problem.blocks}
      />
      <Difference
        eyebrow={INTITULES.difference.eyebrow}
        title={metier.difference.title}
        columns={INTITULES.difference.columns}
        rows={metier.difference.rows}
      />
      {metier.legal ? (
        <Rows
          id="cadre-legal"
          eyebrow={metier.legal.eyebrow}
          title={metier.legal.title}
          items={metier.legal.items}
          note={metier.legal.note}
        />
      ) : null}
      <Rows
        id="methode"
        eyebrow={INTITULES.method.eyebrow}
        title={metier.method.title}
        items={metier.method.steps}
        note={INTITULES.method.guarantee}
      />
      {metier.dossier ? <DossierCard blocs={blocs} /> : null}
      <Faq
        eyebrow={INTITULES.faq.eyebrow}
        title={INTITULES.faq.title}
        entries={metier.faq}
        dossierLabel={SECURITE_DOSSIER.button}
        dossierOnPage={metier.dossier}
      />
      <CtaPanel form={FORM} title={metier.form.title} text={metier.form.text} />
    </IaPage>
  );
}
