import { card, type Resource } from "../ressources.ts";

export const ARTICLE: Resource = {
  ...card("local-ai-switzerland"),
  question: "What is a local AI in a business, and why choose one in Switzerland?",
  answer:
    "A local AI, also called sovereign AI, on-premise AI or on-site AI, is an open language model that runs on a machine installed on the company's premises, without sending documents to an external service. A Swiss company chooses it when its files cannot leave its walls: professional secrecy, official secrecy, the Swiss Federal Act on Data Protection (FADP, revised in 2023), client contracts, or simple caution. LX Studio, in Bassecourt (Jura), installs this type of system for its clients.",
  keyword: "local AI Switzerland",
  blocks: [
    {
      kind: "p",
      text: "This article explains what “local” means in practice, what it changes compared with ChatGPT or Copilot, what hardware it takes, and how to get started without buying a server for nothing.",
    },
    {
      kind: "resume",
      items: [
        "Local means the model runs on a machine on your premises: the documents pass through no third-party server during processing.",
        "The difference from consumer tools is not the quality of the model, it is where your data is read.",
        "For most office tasks, the hardware needed fits in a box the size of a small desktop computer.",
        "The right way to start: one specific task, measured before and after, not a chatbot for everyone.",
      ],
    },
    { kind: "h2", text: "What “local” means, and what it does not mean" },
    {
      kind: "p",
      text: "When you write to ChatGPT, your text goes to the provider's servers, is processed there, and the answer comes back. With a local AI, the model itself is copied onto a machine inside your company. The document stays on its disk, the computation runs on its processor, and the answer has never left the building.",
    },
    {
      kind: "p",
      text: "Local does not mean “home-made” or “less capable”. The open models we install today are published by the same laboratories as the major services, or by teams that follow them closely. For reading an invoice, filing an email or writing the first draft of a report, they do the job.",
    },
    {
      kind: "p",
      text: "Nor does local mean “offline”. The machine can stay connected to your network to receive updates or talk to your software. What matters is that the processing of the documents itself stays in-house.",
    },
    { kind: "h2", text: "Why the question arises particularly in Switzerland" },
    {
      kind: "p",
      text: "Three reasons keep coming up among the companies in French-speaking Switzerland that contact me. The first is legal: the Swiss Federal Act on Data Protection (FADP), revised and in force since 1 September 2023, governs the disclosure of personal data abroad (Articles 16 and 17 FADP, see the source at the bottom of the page).",
    },
    {
      kind: "p",
      text: "The second is professional: fiduciaries, lawyers, doctors and some public administrations are bound by secrecy, and a file that goes to a foreign server raises a question nobody wants to answer in front of a client.",
    },
    {
      kind: "p",
      text: "The third is contractual: many SMEs work for principals whose terms prohibit any subcontracting of data outside Switzerland. An American cloud tool, even a paid one, can put them in breach.",
    },
    { kind: "h2", text: "What a local AI does well, and what is better left to others" },
    {
      kind: "p",
      text: "It is comfortable with repetitive tasks that involve your own documents: reading accounting documents, extracting amounts, sorting emails, writing a first draft from your notes, anonymising a document before it is sent. These are tasks where the model does not need to know the day's news, only to read what you give it.",
    },
    {
      kind: "p",
      text: "It is less useful for open questions about the world, online research or long creative writing, where the largest models keep a lead. Nothing stops you from keeping ChatGPT for those uses, provided you only put in information that is allowed to leave.",
    },
    { kind: "h2", text: "What hardware you really need" },
    {
      kind: "p",
      text: "For the office tasks described above, a recent desktop machine with plenty of memory is enough in most cases. In my installations, it is an Apple Mac mini with 64 GB of unified memory: it fits in the hand, plugs into a power socket and a network cable, and needs no server room. The price of the machine is listed in the quote.",
    },
    {
      kind: "p",
      text: "The classic trap is buying too big too early, on the basis of a need nobody has measured. The right sequence is the reverse: measure the task, choose the model that does it, then size the machine for that model.",
    },
    { kind: "h2", text: "How to get started without getting it wrong" },
    { kind: "h3", text: "Start with a task, not a tool" },
    {
      kind: "p",
      text: "The best starting point is the task that costs your teams the most hours and involves documents you cannot send out. At a fiduciary, it is often document entry. At an SME, sorting the info@ mailbox or sending payment reminders.",
    },
    { kind: "h3", text: "Measure before installing" },
    {
      kind: "p",
      text: "Time the task over a real week. Without that figure, nobody will be able to say whether the installation was worth anything. It is also what stops you buying a machine for a task that only takes two hours a month.",
    },
    { kind: "h3", text: "Keep human validation" },
    {
      kind: "p",
      text: "A local AI proposes, a person validates. For bookkeeping, the journal entry is proposed and the staff member confirms it. For a report, the first draft is written and the author reviews it. That is what makes the tool acceptable to your clients and to you.",
    },
    {
      kind: "quote",
      text: "The question is not whether the AI is good. It is where your documents are read.",
    },
    { kind: "h2", text: "What I do for my clients" },
    {
      kind: "p",
      text: "I install a machine on the premises, connect the system to the existing tools, and deliver one task that runs on its own, with a monthly report of the hours saved. The fiduciaries page describes the most common case, and a free 30-minute diagnostic is the right starting point if you have a task in mind.",
    },
  ],
  sources: [
    {
      label:
        "Federal Act on Data Protection (FADP) of 25 September 2020, as at 1 September 2023, fedlex.admin.ch (English translation for information only)",
      url: "https://www.fedlex.admin.ch/eli/cc/2022/491/en",
    },
    {
      label:
        "Federal Data Protection and Information Commissioner (FDPIC), disclosure of data abroad",
      url: "https://www.edoeb.admin.ch/",
    },
  ],
};
