/**
 * What the inner pages share: the labels of their blocks, the diagnostic form
 * and the security dossier card. English version of ../blocs.ts, same shape.
 */
import type { BlocsContent } from "../shape.ts";

export const INTITULES: BlocsContent["INTITULES"] = {
  /** The main button, under the title of a page and at the end of an article. */
  booking: "Book a free 30-minute diagnostic",
  problem: "The problem",
  difference: { eyebrow: "The difference", columns: ["A generic AI", "LX Studio"] },
  method: {
    eyebrow: "The method",
    /** Guarantee: none published until Tanguy validates its wording (question 10). */
    guarantee: "",
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "The questions I am asked before installing.",
  },
};

export const FORM: BlocsContent["FORM"] = {
  id: "diagnostic",
  eyebrow: "Free diagnostic",
  title:
    "Tell me which task costs you the most. In 30 minutes, I will tell you what AI can do with it.",
  text: "Reply within one working day. The diagnostic is free and commits you to nothing.",
  fields: {
    name: "Your name",
    company: "Company",
    email: "Email",
    phone: "Phone",
    size: "Number of staff",
    task: "The task that takes you the most time",
    taskPlaceholder:
      "For example: Monday's document entry, end-of-month payment reminders, sorting the info@ inbox",
  },
  sizes: ["1 to 5", "6 to 20", "21 to 50", "51 to 200", "More than 200"],
  consent:
    "I agree that my data may be used to process my request, in accordance with the privacy policy.",
  submit: "Request my diagnostic",
  sending: "Sending",
  success: {
    title: "Thank you, your request has been sent.",
    text: "I will reply within one working day. To move faster, you can book a 30-minute slot directly.",
    cta: "Book the diagnostic",
  },
  error:
    "The message could not be sent. Write to me directly at contact@lxstudio.ch or call 078 703 88 00.",
};

/** The security dossier: its version, reused by the PDF, and its download card. */
export const SECURITE_VERSION: BlocsContent["SECURITE_VERSION"] = {
  version: "1.1",
  date: "26.10.2026",
  file: "/security-dossier-lx-studio.pdf",
};

export const SECURITE_DOSSIER: BlocsContent["SECURITE_DOSSIER"] = {
  eyebrow: "Security dossier",
  title: "Download the security dossier (PDF)",
  text: "Four pages: summary for management, architecture and data flows, security measures, compliance and commitments. Enter your name, your company and your email: the dossier opens and is sent to you by email.",
  button: "Download the security dossier (PDF)",
  fields: { name: "Your name", company: "Company", email: "Email" },
  consent:
    "I agree that my data may be used to send me the dossier and answer my questions, in accordance with the privacy policy.",
  submit: "Receive the dossier",
  success: {
    title: "The dossier opens in a new tab.",
    text: "You will also receive it by email. If the window did not appear, use the link below.",
    textNoMail:
      "The email could not be sent. Keep the link below, or write to me at contact@lxstudio.ch to receive it directly.",
    link: "Open the security dossier (PDF)",
  },
  error:
    "The request could not be sent. Write to me at contact@lxstudio.ch and I will send you the dossier directly.",
};
