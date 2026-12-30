import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("accounting-firm-automate-bookkeeping-ai"),
  question:
    "How can a fiduciary automate document entry without the client files leaving the firm?",
  answer:
    "By installing an AI on a machine within the firm, connected to the accounting software. It reads each accounting document, extracts the amounts, dates and VAT, proposes the journal entry, and the staff member validates or corrects it. The system learns from the corrections. The client files do not leave the firm, and the hours spent on document entry are measured before the installation, then every month after it.",
  keyword: "AI for accounting firms",
  blocks: [
    {
      kind: "p",
      text: "This article describes how it works in practice, what the system does well, what still requires human validation, and where to start. It draws on what I install for my clients and on the pilot under way at a firm in French-speaking Switzerland.",
    },
    {
      kind: "resume",
      items: [
        "Document entry is the most repetitive task in the firm and the one best suited to automation.",
        "The system reads the documents on a machine at the firm, sorts them by client file and proposes the journal entries in Bexio.",
        "The staff member validates or corrects; the system learns from the corrections.",
        "The hours spent on document entry are measured before the installation, then every month after it.",
      ],
    },
    { kind: "h2", text: "Why start with document entry" },
    {
      kind: "p",
      text: "In a firm, document entry has three characteristics that make it the ideal starting point: it repeats every week, it follows stable rules, and it involves documents that cannot leave. It is also the task that staff members are least sorry to see go.",
    },
    {
      kind: "p",
      text: "Document recognition tools have been around for a long time. What changes with recent models is their ability to understand an unusual document, to read a handwritten or badly framed invoice, and to propose an account rather than just figures.",
    },
    { kind: "h2", text: "How the system works, step by step" },
    { kind: "h3", text: "1. The documents arrive" },
    {
      kind: "p",
      text: "By scan, by email, by drop into a shared folder or by photo from a phone: the documents are deposited where the firm already receives them. The system monitors these entry points on the firm's network.",
    },
    { kind: "h3", text: "2. Reading" },
    {
      kind: "p",
      text: "Each document is read on the firm's machine. The system identifies the type of document, the supplier or the client, the date, the amounts excluding and including VAT, the VAT rate, the reference. For Swiss QR-bills, it reads the QR code directly, which eliminates entry errors on amounts and payment references. Documents arrive as PDF or as images (scan, photo).",
    },
    { kind: "h3", text: "3. Sorting" },
    {
      kind: "p",
      text: "The document is placed in the folder of the right client file, renamed according to the firm's convention, and ready for archiving. A document the system cannot assign is set aside with the reason, for manual processing.",
    },
    { kind: "h3", text: "4. The proposed journal entry" },
    {
      kind: "p",
      text: "The journal entry is prepared in Bexio, with the account and the VAT code proposed from the client file's chart of accounts and past entries. The staff member sees it in an interface accessible from the firm's network, validates it in one click or corrects it. For Abacus, Crésus or WinBIZ, the status of the connector is specified during the diagnostic.",
    },
    { kind: "h3", text: "5. Learning" },
    {
      kind: "p",
      text: "Each correction is remembered for the client file concerned. A supplier posted once to an account will be proposed there the next time. The correction rate falls over the weeks, and it is tracked in the monthly report.",
    },
    { kind: "h2", text: "What stays in the staff member's hands" },
    {
      kind: "list",
      items: [
        "The final validation of each journal entry: nothing is posted without a click.",
        "The documents set aside: insufficient legibility, unknown client file, doubtful amount.",
        "The judgement calls: a re-invoicing, a down payment, a document that spans two financial years.",
        "The year-end closing, the audit and the client relationship, which are not document entry.",
      ],
    },
    { kind: "h2", text: "What to measure before installing" },
    {
      kind: "p",
      text: "The only figure that matters is the time spent on document entry per week, measured over a real week, client file by client file if possible. That figure says whether the installation is worth it, and it is the benchmark against which the monthly report compares the hours actually saved after the system goes live.",
    },
    {
      kind: "example",
      title: "What the measurement contains",
      lines: [
        "Number of documents per week",
        "Average time per document, entry and sorting",
        "Share of QR-bills",
        "Share of difficult documents (handwritten, photos)",
        "Hours per week, total",
      ],
    },
    {
      kind: "h2",
      text: "Professional secrecy and the Swiss Federal Act on Data Protection (FADP)",
    },
    {
      kind: "p",
      text: "The system is designed so that nothing leaves the firm: reading, sorting and preparing the journal entries take place on the machine installed on your premises, and the exchange with Bexio takes place from your network, with your accounts. The security measures, access, logging and what happens at the end of the contract are described in the security dossier.",
    },
    { kind: "h2", text: "Where to start" },
    {
      kind: "p",
      text: "With a 30-minute diagnostic: we identify the client files and the types of documents that cost the most hours, then we measure. The fiduciaries page describes the offer, and you can book the diagnostic at the bottom of this page.",
    },
  ],
  sources: [
    {
      label:
        "Federal Act on Data Protection (FADP), fedlex.admin.ch (English translation for information only)",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/en",
    },
    {
      label:
        "Swiss Criminal Code, Article 321, fedlex.admin.ch (English translation for information only)",
      url: "https://www.fedlex.admin.ch/eli/cc/54/757_781_799/en#art_321",
    },
    {
      label: "SIX, the QR-bill in Switzerland",
      url: "https://www.six-group.com/en/products-services/banking-services/payment-standardization/standards/qr-bill.html",
    },
  ],
};
