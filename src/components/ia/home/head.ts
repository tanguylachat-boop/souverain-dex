import { SEO, faqEntries } from "@/content/home";
import { pageMeta, jsonLd, webPage, faqSchema, ogImage } from "@/lib/seo";

/**
 * Les balises de l'accueil : titre, description, Open Graph et Twitter
 * (image og/accueil.jpg), canonique, hreflang et balises geo via pageMeta.
 * Le graphe ajoute la page et le FAQPage tiré du bloc 12 ; l'entité
 * ProfessionalService (adresse, téléphone, zone desservie) est dans le
 * graphe commun de __root.tsx.
 */
export function accueilHead() {
  const seo = { ...SEO, image: ogImage("accueil") };
  const { meta, links } = pageMeta(seo);
  return {
    meta,
    links,
    scripts: [jsonLd([webPage(seo), faqSchema(seo.path, faqEntries())])],
  };
}
