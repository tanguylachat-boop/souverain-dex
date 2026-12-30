/**
 * La liste des articles anglais, même forme que `../ressources.ts` : les fiches
 * ici, un fichier par texte dans `ressources/`. Mêmes blocs dans le même ordre,
 * mêmes sources, dates et auteur qu'en français. Les cinq anciens articles ne
 * sont pas traduits : la version anglaise n'a que ces quatre-là. Les URL fedlex
 * pointent vers la traduction anglaise, fournie à titre d'information.
 */
import type { CardText, ResourceCard } from "../ressources.ts";

export type { Resource, ResourceBlock, ResourceCard } from "../ressources.ts";

const AUTHOR = "Tanguy Lachat";

const CARDS = {
  "local-ai-switzerland": {
    title: "Local AI in business: use AI without your data leaving Switzerland",
    summary:
      "What a local AI is, also called sovereign or on-premise AI, what it changes for a Swiss company, which hardware it needs and how to get started.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 7,
    tag: "Local AI",
  },
  "chatgpt-swiss-data-protection-act": {
    title: "ChatGPT and the Swiss Data Protection Act: what your company really risks",
    summary:
      "Putting client data into ChatGPT makes your company responsible under the Swiss FADP. What the law says, the risks, the US CLOUD Act, how to protect yourself.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 8,
    tag: "Data protection",
  },
  "professional-secrecy-ai": {
    title: "Professional secrecy and AI: what fiduciaries, lawyers, doctors must know",
    summary:
      "A file put into an online AI tool is disclosed to a third party. Art. 321 of the Criminal Code, what remains possible, how to use AI without breaching secrecy.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 7,
    tag: "Professional secrecy",
  },
  "accounting-firm-automate-bookkeeping-ai": {
    title: "Fiduciaries: automate document entry with an AI installed at the firm",
    summary:
      "How an AI installed at the firm reads the documents, sorts them and proposes the journal entries in Bexio without a client file leaving, and where to start.",
    published: "2026-10-24",
    updated: "2026-11-05",
    readingMinutes: 8,
    tag: "Fiduciaries",
  },
} satisfies Record<string, CardText>;

/** The card of an article, reused by its own file: title and dates are written once. */
export function card(slug: keyof typeof CARDS): ResourceCard {
  return { slug, author: AUTHOR, ...CARDS[slug] };
}

/** All the cards, most recent first. */
export const ALL_RESOURCES: ReadonlyArray<ResourceCard> = Object.entries(CARDS)
  .map(([slug, text]) => ({ slug, author: AUTHOR, ...text }))
  .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

export function resourceBySlug(slug: string): ResourceCard | undefined {
  return ALL_RESOURCES.find((r) => r.slug === slug);
}
