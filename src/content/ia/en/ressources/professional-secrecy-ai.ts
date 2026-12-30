import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("professional-secrecy-ai"),
  question: "Can a professional bound by secrecy use AI on their files?",
  answer:
    "Yes, provided the files are disclosed to no one, which in principle rules out online tools that read documents on their own servers. Article 321 of the Swiss Criminal Code punishes the disclosure of a secret entrusted by reason of one's profession, and sending a file to an online tool is a disclosure to a third party. An AI installed within the firm, which processes the files without disclosing them, makes it possible to use AI without breaching secrecy. The AI proposes, the professional decides and signs.",
  keyword: "AI professional secrecy",
  blocks: [
    {
      kind: "p",
      text: "This article is for fiduciaries, lawyers, doctors and every profession bound by secrecy. It is not legal advice: the passages that cite the law carry their source and are to be checked with your legal counsel or your professional association.",
    },
    {
      kind: "resume",
      items: [
        "Article 321 of the Swiss Criminal Code punishes the disclosure of a secret entrusted by reason of one's profession, for the professions it lists.",
        "Sending a file to an online tool that reads it on its servers is a disclosure to a third party.",
        "An AI installed within the firm, with no transmission outside, discloses nothing to anyone.",
        "Human validation remains the rule: the AI proposes, the professional decides and signs.",
      ],
    },
    { kind: "h2", text: "What Article 321 of the Swiss Criminal Code says" },
    {
      kind: "p",
      text: "Article 321 of the Swiss Criminal Code punishes members of the clergy, lawyers, defence counsel, notaries, patent attorneys, auditors bound to professional secrecy under the Code of Obligations, doctors, dentists, chiropractors, pharmacists, midwives, psychologists, nurses, physiotherapists, occupational therapists, dietitians, optometrists, osteopaths, and their auxiliaries, who disclose a secret entrusted to them by virtue of their profession. Disclosure is punished on complaint, and the secrecy obligation continues after the end of professional activity.",
    },
    {
      kind: "p",
      text: "Not all fiduciaries are covered by this article as such. Many are bound by secrecy through their contract, through the rules of their professional association, through business secrecy or, for auditors, through company law. The obligation then comes from elsewhere, but the practical question is the same: a file that leaves the firm is a file that has been disclosed.",
    },
    { kind: "h2", text: "Why an online tool is a problem" },
    {
      kind: "p",
      text: "An online AI tool can only read a document once it has received it. The document is therefore transmitted to the provider, stored at least for the duration of the processing, and read by its systems. That the provider promises not to use it for anything else does not change the nature of the act: it has received the secret.",
    },
    {
      kind: "p",
      text: "The client's consent lifts the secrecy, but it must be given with full knowledge of the facts, for each file or each use. Asking every client to consent to their file being read by a foreign provider is rarely realistic, and rarely good for the relationship.",
    },
    { kind: "h2", text: "What remains possible" },
    { kind: "h3", text: "Working on documents that hold no secret" },
    {
      kind: "p",
      text: "Drafting a letter template, summarising published case law, preparing a checklist: none of this discloses a secret, and online tools are useful for it.",
    },
    { kind: "h3", text: "Anonymising before sending" },
    {
      kind: "p",
      text: "A text from which everything that identifies the client has been removed can, depending on the case, be processed online. The difficulty is practical: an invoice, a medical report or a contract are full of identifying details, and manual anonymisation often takes more time than the hoped-for gain.",
    },
    { kind: "h3", text: "Processing on site" },
    {
      kind: "p",
      text: "An AI installed on a machine within the firm reads the files where they are, without transmitting them to anyone. Nobody receives the secret. It is the only configuration that makes it possible to automate the reading of accounting documents, the writing of first drafts or the anonymisation itself, without the question of disclosure ever arising.",
    },
    { kind: "h2", text: "The safeguards that matter, even on site" },
    {
      kind: "list",
      items: [
        "Access to the machine is restricted to people within the firm who are already bound by secrecy.",
        "Every processing operation is logged: who, when, on which file.",
        "Maintenance by an external provider takes place under your control, for a dated intervention, with no permanent access.",
        "The AI proposes and the professional validates: the decision remains a human decision, signed.",
      ],
    },
    {
      kind: "quote",
      text: "Secrecy does not depend on the quality of the tool. It depends on who has seen the file.",
    },
    {
      kind: "p",
      text: "That is the principle of the system I install at fiduciaries: document entry, done within the firm, without a single client file leaving. The fiduciaries page describes how it works, and the security dossier details each measure for your IT manager or your legal counsel.",
    },
  ],
  sources: [
    {
      label:
        "Swiss Criminal Code, Article 321 (breach of professional secrecy), fedlex.admin.ch (English translation for information only)",
      url: "https://www.fedlex.admin.ch/eli/cc/54/757_781_799/en#art_321",
    },
    {
      label:
        "Federal Act on Data Protection (FADP), fedlex.admin.ch (English translation for information only)",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/en",
    },
  ],
};
