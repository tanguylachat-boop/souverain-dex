/**
 * Ce que les pages intérieures partagent : les intitulés de leurs blocs, le
 * formulaire de diagnostic et la carte du dossier sécurité. Le texte propre à une
 * page est dans le fichier de cette page.
 */

export const INTITULES = {
  /** Le bouton principal, sous le titre d'une page et au bas d'un article. */
  booking: "Réserver un diagnostic gratuit de 30 minutes",
  problem: "Le problème",
  difference: { eyebrow: "La différence", columns: ["Une IA générique", "LX Studio"] },
  method: {
    eyebrow: "La méthode",
    /** Garantie : aucune publiée tant que Tanguy n'en valide pas le texte (question 10). */
    guarantee: "",
  },
  faq: { eyebrow: "Questions fréquentes", title: "Les questions qu'on me pose avant d'installer." },
} as const;

export const FORM = {
  id: "diagnostic",
  eyebrow: "Diagnostic gratuit",
  title:
    "Dites-moi quelle tâche vous coûte le plus. Je vous dis en 30 minutes ce que l'IA peut en faire.",
  text: "Réponse sous un jour ouvré. Le diagnostic est gratuit et n'engage à rien.",
  fields: {
    name: "Votre nom",
    company: "Entreprise",
    email: "E-mail",
    phone: "Téléphone",
    size: "Nombre de collaborateurs",
    task: "La tâche qui vous prend le plus de temps",
    taskPlaceholder:
      "Par exemple : la saisie des pièces du lundi, les relances de fin de mois, le tri de la boîte info@",
  },
  sizes: ["1 à 5", "6 à 20", "21 à 50", "51 à 200", "Plus de 200"],
  consent:
    "J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la politique de confidentialité.",
  submit: "Demander mon diagnostic",
  sending: "Envoi en cours",
  success: {
    title: "Merci, votre demande est bien partie.",
    text: "Je vous réponds sous un jour ouvré. Pour aller plus vite, vous pouvez réserver directement un créneau de 30 minutes.",
    cta: "Réserver le diagnostic",
  },
  error:
    "L'envoi n'a pas abouti. Écrivez-moi directement à contact@lxstudio.ch ou appelez le 078 703 88 00.",
} as const;

/** Le dossier sécurité : sa version, reprise par le PDF, et sa carte de téléchargement. */
export const SECURITE_VERSION = {
  version: "1.1",
  date: "26.10.2026",
  file: "/dossier-securite-lx-studio.pdf",
} as const;

export const SECURITE_DOSSIER = {
  eyebrow: "Dossier sécurité",
  title: "Télécharger le dossier sécurité (PDF)",
  text: "Quatre pages : résumé pour la direction, architecture et flux de données, mesures de sécurité, conformité et engagements. Indiquez votre nom, votre entreprise et votre e-mail : le dossier s'ouvre et vous est envoyé par e-mail.",
  button: "Télécharger le dossier sécurité (PDF)",
  fields: { name: "Votre nom", company: "Entreprise", email: "E-mail" },
  consent:
    "J'accepte que mes données soient utilisées pour m'envoyer le dossier et répondre à mes questions, conformément à la politique de confidentialité.",
  submit: "Recevoir le dossier",
  success: {
    title: "Le dossier s'ouvre dans un nouvel onglet.",
    text: "Vous le recevez aussi par e-mail. Si la fenêtre n'est pas apparue, utilisez le lien ci-dessous.",
    textNoMail:
      "L'envoi par e-mail n'a pas abouti. Gardez le lien ci-dessous, ou écrivez-moi à contact@lxstudio.ch pour le recevoir directement.",
    link: "Ouvrir le dossier sécurité (PDF)",
  },
  error:
    "L'envoi n'a pas abouti. Écrivez-moi à contact@lxstudio.ch, je vous envoie le dossier directement.",
} as const;
