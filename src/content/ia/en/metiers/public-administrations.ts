import type { Metier } from "../../metiers.ts";

export const PUBLIC_ADMINISTRATIONS: Metier = {
  slug: "public-administrations",
  path: "/en/public-administrations",
  seo: {
    title: "On-premise AI for police and public administrations | LX Studio",
    description:
      "Reports drafted and documents anonymised by an AI installed on the servers of your municipality, canton or police force. No data leaves your network.",
    keywords:
      "AI public administration Switzerland, AI police reports, AI document anonymisation, sovereign AI public administration, on-premise AI French-speaking Switzerland",
  },
  hero: {
    eyebrow: "Police and public administrations · French-speaking Switzerland",
    title:
      "AI for police and public administrations: reports drafted and documents anonymised, on your servers.",
    sub: "An AI installed on the servers of a municipality, a cantonal department or a police force drafts the first versions of reports from your notes and anonymises documents before they are passed on. No data leaves your network: that is the basic condition for working under official secrecy (Article 320 of the Swiss Criminal Code).",
  },
  tasks: {
    eyebrow: "What the system does",
    title: "The writing work, done before proofreading.",
    items: [
      {
        title: "Report drafting",
        text: "From your notes, minutes or forms, the system produces a first version structured according to your template. You proofread and sign.",
      },
      {
        title: "Anonymisation",
        text: "Names, addresses, number plates, numbers: personal data is spotted and replaced before a document is passed on or archived. The categories handled are set with you at installation.",
      },
      {
        title: "Filing and search",
        text: "Documents are indexed on your server so that a file can be found by its content, without any index leaving your walls.",
      },
      {
        title: "Logging",
        text: "Every processing operation is logged: who launched what, on which document, at what time. The format and the retention period of the logs are set with you at installation.",
      },
    ],
  },
  problem: {
    title: "You want AI. You cannot put a file into it.",
    blocks: [
      "Your officers spend hours drafting, rewording and redacting documents.",
      "Consumer AI tools would help them, but no file can go to a foreign server.",
      "So the reports wait, and the core work comes after the writing.",
    ],
  },
  difference: {
    title: "Others sell you a server. I deliver the report, already drafted.",
    rows: [
      {
        label: "What we install",
        generic: "A chatbot",
        lx: "Drafting and anonymisation, running on their own",
      },
      {
        label: "Who has to use it",
        generic: "Your officers have to learn it",
        lx: "They proofread, the rest runs in the background",
      },
      {
        label: "How we measure",
        generic: "Nothing",
        lx: "The writing hours recovered every month",
      },
      { label: "Where the data is", generic: "Often in the cloud", lx: "On your servers" },
    ],
  },
  method: {
    title: "We measure before installing, and we check afterwards.",
    steps: [
      {
        title: "Diagnostic",
        meta: "30 minutes, free",
        text: "We identify the documents that cost the most hours to produce.",
      },
      {
        title: "Measurement",
        meta: "Before you sign",
        text: "We time the drafting and the anonymisation on real files, and put a figure on the recoverable hours.",
      },
      {
        title: "Solution",
        meta: "On your servers",
        text: "The system is installed on your infrastructure, with your document templates, and validated with your IT manager.",
      },
      {
        title: "Check",
        meta: "Every month",
        text: "A monthly report of the hours actually saved. If the gap with the measurement is too wide, we adjust.",
      },
    ],
  },
  faq: [
    {
      q: "Where is the data processed?",
      a: "On your servers or on a machine installed on your premises. No call to an external service during processing.",
      dossier: true,
    },
    {
      q: "Who controls access?",
      a: "You do. Accounts are created and removed by you, every action is logged, and integration with your existing directory is examined during the diagnostic.",
      dossier: true,
    },
    {
      q: "What about official secrecy?",
      a: "Public officials are bound by official secrecy (Article 320 of the Swiss Criminal Code). Processing that lets no document leave your network is the basic condition for considering it; the final assessment rests with your legal department.",
      dossier: true,
    },
    {
      q: "Does the system make decisions?",
      a: "No. It drafts first versions and proposes anonymisations. The decision and the signature remain human.",
    },
    {
      q: "How much does it cost?",
      a: "Quoted after the diagnostic, depending on the types of documents and the volume.",
    },
  ],
  form: {
    title:
      "Tell me which documents cost you the most. I will tell you in 30 minutes what AI can do with them.",
    text: "Reply within one working day. The diagnostic is free and without obligation.",
  },
  dossier: true,
};
