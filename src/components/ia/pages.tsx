import type { Lang } from "@/content/ia/lang";
import type { Resource, ResourceBlock, ResourceCard } from "@/content/ia/ressources";
import type { BlocsContent, HomeContent, SecuriteContent, ShellContent } from "@/content/ia/shape";
import { IaPage } from "./Shell";
import { PageHero } from "./PageHero";
import { Demo, FactsBand, Problem, Rows, Difference, Sectors, Posts } from "./sections";
import { CtaPanel, DossierCard, DossierButton } from "./forms";
import { Faq } from "./Faq";
import { T } from "./text";
import { L, fmtDate } from "./lang";
import {
  pageMeta,
  jsonLd,
  webPage,
  faqSchema,
  breadcrumbs,
  articleSchema,
  ogImage,
  CRUMBS,
  SITE_URL,
} from "@/lib/seo";

/**
 * Les pages partagées par les deux langues : l'accueil, la sécurité, la
 * liste des ressources et un article. Ce fichier est dans le chunk principal
 * (le routeur y garde les fonctions `head`) : il n'importe donc aucun texte.
 * Chaque route, française ou anglaise, donne les siens au composant et à
 * `xxxHead`, pour qu'un visiteur ne télécharge que ceux de sa page et de sa langue.
 */

/** Ce que toutes les pages intérieures reçoivent : la coque et les blocs partagés, dans leur langue. */
type Interieur = { shell: ShellContent; blocs: BlocsContent };

/** Le nom de l'image de partage : les français à la racine de /og, les anglais sous /og/en. */
const og = (lang: Lang, fr: string, en: string) => ogImage(lang === "en" ? `en/${en}` : fr);

/* --------------------------------------------------------------------------
 * Accueil
 * ------------------------------------------------------------------------ */
export function homeHead(lang: Lang, home: HomeContent) {
  const SEO = { ...home.HOME_SEO, image: og(lang, "accueil", "home") };
  const { meta, links } = pageMeta(SEO);
  const transcript = [home.DEMO.chapters[0]?.title ?? "", ...home.DEMO.chapters.map((c) => c.text)]
    .join(" ")
    .trim();
  return {
    meta,
    links,
    scripts: [
      jsonLd([
        webPage(SEO),
        faqSchema(SEO.path, home.FAQ.entries),
        {
          "@type": "VideoObject",
          "@id": `${SITE_URL}${SEO.path === "/" ? "/" : SEO.path}#demo-video`,
          name: home.DEMO.title,
          description: home.DEMO.text,
          thumbnailUrl: [`${SITE_URL}${home.DEMO.poster}`],
          contentUrl: `${SITE_URL}${home.DEMO.mp4}`,
          uploadDate: home.DEMO.uploadDate,
          duration: home.DEMO.duration,
          width: 1280,
          height: 720,
          // La voix est en français dans les deux langues ; le texte écrit suit la page.
          inLanguage: "fr-CH",
          transcript,
          isFamilyFriendly: true,
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": "Service",
          "@id": `${SITE_URL}${SEO.path === "/" ? "/" : SEO.path}#service`,
          name:
            lang === "en"
              ? "On-premise AI for companies in Switzerland"
              : "IA installée sur site pour les entreprises de Suisse romande",
          serviceType:
            lang === "en"
              ? "On-premise artificial intelligence, installed on site"
              : "Intelligence artificielle installée sur site",
          description: home.HOME_SEO.description,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Country", name: "Switzerland" },
          url: `${SITE_URL}${SEO.path === "/" ? "/" : SEO.path}`,
        },
      ]),
    ],
  };
}

/**
 * L'accueil anglais, à /en : ses textes actuels, dans le nouveau système, en
 * attendant la traduction de la nouvelle page d'accueil (phase 3 du brief de
 * refonte). Les logos clients sont retirés, comme sur l'accueil français.
 */
export function HomePage({
  shell,
  blocs,
  home,
  resources,
}: Interieur & { home: HomeContent; resources: ReadonlyArray<ResourceCard> }) {
  const { site } = shell;
  const { HERO, PROBLEM, DIFFERENCE, METHOD, ARTICLES_TEASER, FAQ } = home;
  const teaser = ARTICLES_TEASER.slugs
    .map((slug) => resources.find((r) => r.slug === slug))
    .filter((r) => r !== undefined);
  return (
    <IaPage shell={shell}>
      <PageHero eyebrow={HERO.eyebrow} title={HERO.title} sub={HERO.sub}>
        <a className="lx-btn" href={site.bookingHref()}>
          {HERO.primary.label}
        </a>
        <a className="lx-link" href={HERO.secondary.to}>
          {HERO.secondary.label} →
        </a>
      </PageHero>
      <FactsBand items={site.TRUST} />
      <Demo demo={home.DEMO} />
      <Problem eyebrow={PROBLEM.eyebrow} title={PROBLEM.title} blocks={PROBLEM.blocks} />
      <Difference
        eyebrow={DIFFERENCE.eyebrow}
        title={DIFFERENCE.title}
        columns={DIFFERENCE.columns}
        rows={DIFFERENCE.rows}
      />
      <Rows
        id="methode"
        eyebrow={METHOD.eyebrow}
        title={METHOD.title}
        items={METHOD.steps}
        note={METHOD.guarantee}
      />
      <Sectors sectors={home.SECTORS} />
      <Posts
        eyebrow={ARTICLES_TEASER.eyebrow}
        title={ARTICLES_TEASER.title}
        items={teaser}
        cta={ARTICLES_TEASER.cta}
      />
      <CtaPanel form={blocs.FORM} />
      <Faq
        eyebrow={FAQ.eyebrow}
        title={FAQ.title}
        entries={FAQ.entries}
        dossierLabel={blocs.SECURITE_DOSSIER.button}
      />
    </IaPage>
  );
}

/* --------------------------------------------------------------------------
 * Sécurité : la page que lit le responsable informatique. Même source de
 * contenu que le PDF (content/ia/securite.ts et en/securite.ts).
 * ------------------------------------------------------------------------ */
export function securiteHead(lang: Lang, securite: SecuriteContent) {
  const SEO = { ...securite.SECURITE_SEO, image: og(lang, "securite", "security") };
  const { meta, links } = pageMeta(SEO);
  return {
    meta,
    links,
    scripts: [
      jsonLd([
        webPage(SEO, { breadcrumb: true }),
        breadcrumbs(
          [CRUMBS[lang].home, { name: securite.SECURITE_HERO.eyebrow, path: SEO.path }],
          SEO.path,
        ),
      ]),
    ],
  };
}

export function SecuritePage({
  shell,
  blocs,
  securite,
}: Interieur & { securite: SecuriteContent }) {
  const { ui } = shell;
  const { SECURITE_HERO, SECURITE_SECTIONS, SECURITE_ENGAGEMENTS, SECURITE_VERSION } = securite;
  return (
    <IaPage shell={shell}>
      <PageHero eyebrow={SECURITE_HERO.eyebrow} title={SECURITE_HERO.title} sub={SECURITE_HERO.sub}>
        <DossierButton label={blocs.SECURITE_DOSSIER.button} local />
      </PageHero>

      <section className="lx-section" aria-labelledby="mesures-titre">
        <div className="lx-container">
          <h2 id="mesures-titre" className="lx-label lx-pastille">
            {ui.securite.measuresTitle}
          </h2>
          <nav aria-label={ui.securite.tocLabel}>
            <ul className="lx-toc">
              {SECURITE_SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lx-measures">
            {SECURITE_SECTIONS.map((s) => (
              <article key={s.id} id={s.id} className="lx-measure" data-rv="">
                <h3 className="lx-h3">{s.title}</h3>
                <div>
                  <p className="lx-text lx-measure-summary">
                    <T>{s.summary}</T>
                  </p>
                  <ul className="lx-points">
                    {s.points.map((point) => (
                      <li key={point}>
                        <T>{point}</T>
                      </li>
                    ))}
                  </ul>
                  {s.source ? (
                    <p className="lx-meta">
                      {ui.securite.sourceLabel}{" "}
                      <a href={s.source.url} target="_blank" rel="noopener noreferrer">
                        {s.source.label}
                      </a>
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
            <article id="engagements" className="lx-measure" data-rv="">
              <h3 className="lx-h3">{ui.securite.engagementsTitle}</h3>
              <div>
                <p className="lx-text lx-measure-summary">{ui.securite.engagementsSummary}</p>
                <ul className="lx-points">
                  {SECURITE_ENGAGEMENTS.map((e) => (
                    <li key={e}>
                      <T>{e}</T>
                    </li>
                  ))}
                </ul>
                <p className="lx-meta">
                  {ui.securite.versionLine(SECURITE_VERSION.version, SECURITE_VERSION.date)}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <DossierCard blocs={blocs} />
      <CtaPanel form={blocs.FORM} title={ui.securite.ctaTitle} text={ui.securite.ctaText} />
    </IaPage>
  );
}

/* --------------------------------------------------------------------------
 * Ressources : la liste.
 * ------------------------------------------------------------------------ */
export function resourcesHead({ lang, ui }: ShellContent, resources: ReadonlyArray<ResourceCard>) {
  const SEO = {
    path: ui.paths.ressources,
    ...ui.resources.seo,
    image: og(lang, "ressources", "resources"),
  };
  const { meta, links } = pageMeta(SEO);
  return {
    meta,
    links,
    scripts: [
      jsonLd([
        {
          ...webPage(SEO, { breadcrumb: true }),
          "@type": "CollectionPage",
          mainEntity: { "@id": `${SITE_URL}${SEO.path}#list` },
        },
        breadcrumbs([CRUMBS[lang].home, CRUMBS[lang].resources], SEO.path),
        {
          "@type": "ItemList",
          "@id": `${SITE_URL}${SEO.path}#list`,
          numberOfItems: resources.length,
          itemListElement: resources.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: r.title,
            url: `${SITE_URL}${ui.resourcePath(r.slug)}`,
          })),
        },
      ]),
    ],
  };
}

export function ResourcesPage({
  shell,
  blocs,
  resources,
}: Interieur & { resources: ReadonlyArray<ResourceCard> }) {
  const { ui } = shell;
  return (
    <IaPage shell={shell}>
      <PageHero eyebrow={ui.resources.eyebrow} title={ui.resources.title} sub={ui.resources.sub} />
      <Posts
        id="articles"
        eyebrow={ui.resources.listEyebrow}
        title={ui.resources.listTitle}
        items={resources}
      />
      <CtaPanel form={blocs.FORM} />
    </IaPage>
  );
}

/* --------------------------------------------------------------------------
 * Un article.
 * ------------------------------------------------------------------------ */
export function resourceHead(lang: Lang, r: Resource) {
  const path = `${CRUMBS[lang].resources.path}/${r.slug}`;
  const image = og(lang, r.slug, r.slug);
  const { meta, links } = pageMeta({
    path,
    title: r.seoTitle ?? r.title,
    description: r.seoDescription ?? r.summary,
    image,
  });
  return {
    meta: [
      ...meta,
      { property: "og:type", content: "article" },
      { property: "article:published_time", content: r.published },
      ...(r.updated ? [{ property: "article:modified_time", content: r.updated }] : []),
      { property: "article:author", content: r.author },
    ],
    links,
    scripts: [
      jsonLd([
        articleSchema(r, path, image),
        faqSchema(path, [{ q: r.question, a: r.answer }]),
        breadcrumbs([CRUMBS[lang].home, CRUMBS[lang].resources, { name: r.title, path }], path),
      ]),
    ],
  };
}

function Prose({ block, summaryLabel }: { block: ResourceBlock; summaryLabel: string }) {
  switch (block.kind) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "p":
      return (
        <p>
          <T>{block.text}</T>
        </p>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <T>{item}</T>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
        </blockquote>
      );
    case "resume":
      return (
        <aside className="lx-resume" aria-label={summaryLabel}>
          <p className="lx-label">{summaryLabel}</p>
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      );
    case "example":
      return (
        <figure className="lx-example">
          <figcaption className="lx-label">{block.title}</figcaption>
          <dl>
            {block.lines.map((line) => {
              const [label, value = ""] = line.split(/\s*:\s*(.*)/s);
              return (
                <div key={line}>
                  <dt>{label}</dt>
                  <dd>
                    <T>{value}</T>
                  </dd>
                </div>
              );
            })}
          </dl>
        </figure>
      );
  }
}

export function ResourcePage({
  shell,
  blocs,
  resources,
  r,
}: Interieur & { resources: ReadonlyArray<ResourceCard>; r: Resource }) {
  const { site, ui } = shell;
  const others = resources.filter((o) => o.slug !== r.slug).slice(0, 4);
  return (
    <IaPage shell={shell}>
      <PageHero
        eyebrow={r.tag}
        title={r.title}
        meta={
          <p className="lx-meta lx-article-meta">
            <span>
              {ui.by} <strong>{r.author}</strong>
            </span>
            <time dateTime={r.published}>{fmtDate(r.published)}</time>
            {r.updated && r.updated !== r.published ? (
              <time dateTime={r.updated}>
                {ui.updatedOn} {fmtDate(r.updated)}
              </time>
            ) : null}
            <span>
              {r.readingMinutes} {ui.readingMinutes}
            </span>
          </p>
        }
      />
      <section className="lx-section lx-article-wrap">
        <div className="lx-container">
          <article className="lx-article">
            {/* La question que l'article traite, visible, comme dans le balisage FAQPage. */}
            <p className="lx-label lx-article-question">{r.question}</p>
            <p className="lx-lead">{r.answer}</p>
            {r.blocks.map((block, i) => (
              <Prose key={i} block={block} summaryLabel={ui.summaryBox} />
            ))}
            {r.sources.length > 0 ? (
              <section className="lx-sources" aria-labelledby="sources-title">
                <h2 id="sources-title">{ui.sources}</h2>
                <ol>
                  {r.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            <div className="lx-article-links">
              <a href={site.bookingHref()} className="lx-btn">
                {blocs.INTITULES.booking}
              </a>
              <L to={ui.paths.fiduciaires} className="lx-link">
                {ui.seeFiduciaires} →
              </L>
            </div>
          </article>
        </div>
      </section>
      <Posts id="suite" eyebrow={ui.readNext.eyebrow} title={ui.readNext.title} items={others} />
      <CtaPanel form={blocs.FORM} />
    </IaPage>
  );
}
