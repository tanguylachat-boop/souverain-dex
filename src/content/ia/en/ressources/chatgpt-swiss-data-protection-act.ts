import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("chatgpt-swiss-data-protection-act"),
  seoTitle: "Swiss data protection law and AI tools: what companies risk",
  seoDescription:
    "Putting client data into ChatGPT makes your company responsible under the Swiss FADP: what the law requires, the real risks, the US CLOUD Act and safe use.",
  question: "What does a Swiss company risk when it puts personal data into ChatGPT?",
  answer:
    "Under the Swiss Federal Act on Data Protection (FADP, revised in 2023), a company that puts personal data into ChatGPT remains responsible for that processing, including the disclosure of that data abroad, since the provider is established outside Switzerland. The risk depends on what is sent: an anonymous text poses no problem, whereas a client file that contains names does. The simplest way to stay within the law is not to send anything: anonymise first, or process the documents on site.",
  keyword: "ChatGPT Swiss data protection act",
  blocks: [
    {
      kind: "p",
      text: "This article is not legal advice. It summarises what the law says, based on its articles and on the publications of the Federal Data Protection and Information Commissioner (FDPIC), and it describes what I observe in companies in French-speaking Switzerland. The points flagged for checking must be checked with your legal counsel.",
    },
    {
      kind: "resume",
      items: [
        "The Swiss Federal Act on Data Protection (FADP, revised in 2023) applies to every Swiss company that processes personal data, whatever its size.",
        "Putting a document containing personal data into a cloud tool is processing and, depending on the provider, a disclosure abroad.",
        "The real risk comes down to three points: the basis for the processing, informing the people concerned, and data security.",
        "The simple solution is not to send: anonymise first, or process on site.",
      ],
    },
    { kind: "h2", text: "What the FADP requires, in four points" },
    {
      kind: "p",
      text: "The revised Swiss Federal Act on Data Protection came into force on 1 September 2023. It applies to the processing of personal data, that is, any information relating to an identified or identifiable person: a name, an email address, a phone number, but also an invoice made out to a person or a report that mentions someone (Article 5 FADP).",
    },
    {
      kind: "list",
      items: [
        "The principles: lawfulness, good faith, proportionality, purpose. You process only what is necessary, for a recognisable purpose (Article 6 FADP).",
        "Information: the person must know that their data is being collected and, where applicable, disclosed abroad, with the name of the recipient country (Article 19 FADP).",
        "Security: technical and organisational measures appropriate to the risk (Article 8 FADP).",
        "Disclosure abroad: permitted if the country offers adequate protection or if safeguards are in place, otherwise subject to the exceptions provided for, such as express consent (Articles 16 and 17 FADP).",
      ],
    },
    { kind: "h2", text: "Why this applies to ChatGPT" },
    {
      kind: "p",
      text: "When a staff member pastes a client's email into ChatGPT to draft a reply, three things happen: personal data is processed, it is disclosed to a third party, and that third party is established outside Switzerland. Each of these three things falls under the law.",
    },
    {
      kind: "p",
      text: "Paid versions and business plans come with contractual commitments that change the analysis on security and on the use of data for training. They do not change the fact that the document has left your company. The exact terms are those published by each provider at the time you sign.",
    },
    { kind: "h2", text: "What is risky, and what is not" },
    { kind: "h3", text: "No personal data, no problem" },
    {
      kind: "p",
      text: "Asking ChatGPT to reword an internal policy, summarise a public article or write an email template with no names or references processes no personal data. It is the most common use, and from this point of view it is risk-free.",
    },
    {
      kind: "h3",
      text: "Ordinary personal data: a question of basis and information",
    },
    {
      kind: "p",
      text: "A client's email with their name and their request, a contact list, a contract in someone's name: these are ordinary personal data. Sending them assumes that the processing is proportionate, that the people concerned have been informed, and that the disclosure abroad is covered. In practice, few companies have done this work.",
    },
    { kind: "h3", text: "Sensitive personal data: the red zone" },
    {
      kind: "p",
      text: "The law gives greater protection to certain data: health and intimate life, religious, philosophical, political or trade union views, racial or ethnic origin, criminal or administrative proceedings and sanctions, social assistance measures, genetic and biometric data (Article 5 FADP). A medical file, a police file or a debt enforcement case should not go through a consumer cloud tool. Lawyers and the health professions add professional secrecy on top, public administrations add official secrecy.",
    },
    { kind: "h2", text: "What the company actually risks" },
    {
      kind: "p",
      text: "The FADP provides for criminal fines aimed at the natural persons responsible, of up to CHF 250'000 in the cases set out in the law, in particular for intentional breach of the duty to provide information (Article 60 FADP) or for disclosure of data abroad without safeguards or an applicable exception (Article 61 FADP). The FDPIC can also open an investigation and order measures.",
    },
    {
      kind: "p",
      text: "The most frequent risk, however, is not the fine. It is the question from a client, a principal or an auditor: “Where did our data go?” A vague answer costs more than proceedings.",
    },
    { kind: "h2", text: "And the US CLOUD Act?" },
    {
      kind: "p",
      text: "The US CLOUD Act, a US law in force since 2018, allows the United States authorities to demand from a provider subject to their law the data it controls, wherever that data is stored. Hosting “in Europe” with an American provider therefore does not settle the question of disclosure abroad. The only way not to have to answer it is for the document never to be under the control of such a provider: processed on site, it stays under yours.",
    },
    { kind: "h2", text: "How to use AI without exposing yourself" },
    {
      kind: "list",
      items: [
        "Write a simple rule for your teams: no personal data in a cloud tool without approval, and never any sensitive personal data.",
        "Anonymise before sending, when possible: remove names, addresses, numbers, references.",
        "Process on site what cannot leave: a local AI installed on the company's premises reads the documents without disclosing them to anyone.",
        "Keep a record of processing activities and document the choice made for each use, so that you can answer the day someone asks.",
      ],
    },
    {
      kind: "quote",
      text: "The simplest way to comply with the law on disclosing data abroad is to disclose nothing.",
    },
    {
      kind: "p",
      text: "That is the principle behind what I install for my clients: one specific task, processed on a machine on their premises, without a single document leaving. The security page describes the measures in detail, and a free 30-minute diagnostic is the right starting point if you have a use in mind.",
    },
  ],
  sources: [
    {
      label:
        "Federal Act on Data Protection (FADP), Articles 5, 6, 8, 16, 17, 19 and 60, fedlex.admin.ch (English translation for information only)",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/en",
    },
    {
      label:
        "Federal Data Protection and Information Commissioner (FDPIC), the new Data Protection Act",
      url: "https://www.edoeb.admin.ch/",
    },
    {
      label:
        "Clarifying Lawful Overseas Use of Data Act (CLOUD Act), H.R. 4943, 115th United States Congress, congress.gov",
      url: "https://www.congress.gov/bill/115th-congress/house-bill/4943",
    },
  ],
};
