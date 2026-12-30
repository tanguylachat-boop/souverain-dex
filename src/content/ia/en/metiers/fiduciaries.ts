import type { Metier } from "../../metiers.ts";

export const FIDUCIARIES: Metier = {
  slug: "fiduciaries",
  path: "/en/fiduciaries",
  seo: {
    title: "AI for fiduciaries: documents booked in-house | LX Studio",
    description:
      "An AI installed at the firm books accounting documents, reads Swiss QR-bills and writes to Bexio. No client file leaves the firm. FADP and professional secrecy.",
    keywords:
      "AI for fiduciaries Switzerland, AI accounting firm, automated bookkeeping AI, Bexio AI, professional secrecy AI, Swiss data protection act AI",
  },
  hero: {
    eyebrow: "Fiduciaries · Jura and French-speaking Switzerland",
    title:
      "AI for fiduciaries: your accounting documents booked at the firm. Not one client file leaves it.",
    sub: "An AI installed on a machine in your office reads the documents, files them, books them in Bexio and leaves the validation to you. Nothing goes to an external server. The product is already running as a pilot in a firm in French-speaking Switzerland.",
  },
  tasks: {
    eyebrow: "What the system does",
    title: "Monday's documents, processed before your first coffee.",
    items: [
      {
        title: "Document reading",
        text: "Supplier invoices, receipts, statements, Swiss QR-bills: each document is read, and its amounts, dates, VAT and references are extracted on the firm's machine.",
      },
      {
        title: "Filing and renaming",
        text: "Each document is filed in the right client's folder, renamed according to your convention, ready for archiving.",
      },
      {
        title: "Booking in Bexio",
        text: "The journal entry is proposed in Bexio with the account and the VAT code. You validate, you correct, and the system learns from your corrections. For Abacus, Crésus and WinBIZ, the status of the connector is clarified during the diagnostic.",
      },
      {
        title: "Reminders and missing documents",
        text: "The system spots the documents that are missing and prepares the reminders to your clients, which you send in one click.",
      },
    ],
  },
  problem: {
    title: "You want AI. You cannot put your clients' files into it.",
    blocks: [
      "Your staff spend hours re-entering documents that nobody will read twice.",
      "The AI tools on the market would help, but they send your clients' documents to servers outside the firm, and professional secrecy does not allow it.",
      "So the bookkeeping stays manual, and year-end closings are still done in the evening.",
    ],
  },
  difference: {
    title: "Others sell you a server. I deliver your documents, already booked.",
    rows: [
      {
        label: "What we install",
        generic: "A chatbot",
        lx: "Document entry, running on its own",
      },
      {
        label: "Who has to use it",
        generic: "Your staff have to learn it",
        lx: "They validate, the rest runs in the background",
      },
      {
        label: "How we measure",
        generic: "Nothing",
        lx: "The bookkeeping hours recovered every month",
      },
      { label: "Where the files are", generic: "Often in the cloud", lx: "At the firm" },
    ],
  },
  method: {
    title: "We measure the bookkeeping before installing, and we check afterwards.",
    steps: [
      {
        title: "Diagnostic",
        meta: "30 minutes, free",
        text: "We identify the client files and the types of documents that cost the most hours.",
      },
      {
        title: "Measurement",
        meta: "Before you sign",
        text: "We time the bookkeeping over a real week and put a figure on the recoverable hours, before you sign anything.",
      },
      {
        title: "Solution",
        meta: "At the firm",
        text: "The machine is installed at the firm, connected to Bexio and to your files. You validate the journal entries on your real client files before it goes live.",
      },
      {
        title: "Check",
        meta: "Every month",
        text: "A monthly report of the hours actually saved, for several months. If the gap with the measurement is too wide, we adjust.",
      },
    ],
  },
  faq: [
    {
      q: "Do my clients' files leave the firm?",
      a: "No. Reading, filing and booking take place on the machine installed at the firm. No document is sent to an external service during processing.",
      dossier: true,
    },
    {
      q: "What about professional secrecy?",
      a: "The system is designed so that nothing leaves the firm, which is the condition for working on files covered by professional secrecy. The security dossier describes each measure.",
      dossier: true,
    },
    {
      q: "Does it work with Bexio, Abacus, Crésus or WinBIZ?",
      a: "Bexio: yes. Abacus, Crésus and WinBIZ: the status of the connector is clarified during the diagnostic, depending on your version.",
    },
    {
      q: "What does the system do with a document it does not understand?",
      a: "It sets it aside with the reason, and you process it by hand. Nothing is booked without a sufficient confidence level, and you keep the final validation.",
    },
    {
      q: "How much does it cost?",
      a: "Quoted after the diagnostic, depending on the number of client files and the volume of documents. The quote details the hours and what is included.",
    },
  ],
  form: {
    title:
      "Tell me how many documents you book each month. I will tell you in 30 minutes what the firm can recover.",
    text: "Reply within one working day. The diagnostic is free and without obligation.",
  },
  dossier: true,
};
