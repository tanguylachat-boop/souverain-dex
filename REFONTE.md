# lxstudio.ch : le site en place

Ce document décrit la version « Aube » (branche `feat/accueil-vivant`, 27.12.2026), qui remplace le système encre et papier de la refonte du 02.12.2026. L'histoire de cette première refonte (brief du 30.11.2026, écarts, mesures) est dans l'historique git de ce fichier.

## 1. Pourquoi cette version

Demande de Tanguy du 27.12.2026 : « [notre site] est vraiment plat, sans vie, sans crédibilité […] Des promesses très très très fortes. Il faut qu'on pense pas à nos fonctionnalités, mais à la version que nos clients veulent devenir », avec novextra.ch comme référence d'énergie. Relevé le même jour : les sites des concurrents romands lus (2DS, Finalyn, Neurokai, Algoria, i-fixit, Volteyr) parlent tous d'IA et d'outils, aucun ne dit ce que le client devient. Les textes, les images et les objets 3D sont les nôtres ; rien n'est repris de Novextra.

**L'idée.** Il est 21 h 40, le patron fait encore des offres à la table de la cuisine ; puis l'aube se lève. Les blocs de nuit portent les promesses, les blocs blancs portent les preuves. Un seul accent, le feu.

## 2. Système de design

- **Jetons** : `src/styles/tokens.css` (nuit, encre, brume, pêche, feu, rouge). `--rouge` pour les boutons, `--rouge-texte` pour du texte sur fond clair (5,2:1 au moins).
- **Polices** auto-hébergées : Bricolage Grotesque (titres, largeur 85 %, 500 à 800), Inter (texte, 400 et 500). Licences OFL dans `public/fonts/`.
- **Objets en verre** (`src/components/ia/verre/`) : le X de LX et un anneau torsadé, dessinés en direct par la carte graphique, sans fichier 3D ni librairie. Tout se passe dans un fil à part (`ouvrier.ts`) : ni le démarrage ni le dessin ne bloquent la page. Un objet ne tourne que s'il est à l'écran, et garde le même canvas toute la visite (Safari n'accepte qu'une quinzaine de contextes WebGL). Sans carte graphique, sur Safari avant 17 ou avec le mouvement réduit, l'image d'attente reste. `npm run objets` refait ces images, les quatre objets satinés des cartes et les lueurs du ciel.
- **Ciel** (`Ciel.tsx`) : des lueurs de 192 px étirées, 2 à 4 Ko chacune, au lieu de grands dégradés animés (50 Mo de mémoire graphique sur un iPhone).
- **Mouvement** (`effects.ts`) : apparition, titres mot à mot, chiffres qui montent, journée pilotée par le défilement, cartes qui s'empilent sur téléphone. Tout est posé d'emblée avec `prefers-reduced-motion`, tout est lisible sans script.
- **Feuille de style intégrée à la page** (`inlineCss`, option encore expérimentale de TanStack Start) : le premier texte arrive un aller-retour réseau plus tôt.

## 3. L'accueil

Textes et valeurs variables dans `src/content/home.ts`, composants dans `src/components/ia/home/`.

| #   | Bloc                                       | Ce qu'il dit                                                                                                                                          |
| --- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Premier écran, avec le bandeau des clients | « Vous êtes 10. Passez devant ceux qui sont 50. »                                                                                                     |
| 2   | La journée                                 | Ce soir 21:40, puis 90 jours après : 07:12, 10:30, 17:00, samedi                                                                                      |
| 3   | Ce que vous devenez                        | « Vous devenez l'entreprise qui répond la première, qui n'oublie plus rien, qui grandit sans recruter, qui tourne sans vous. » Trois chiffres sourcés |
| 4   | Garantie                                   | « Rentable en 90 jours. Sinon, nous travaillons sans être payés. »                                                                                    |
| 5   | Preuves                                    | Un cas en grand avec les écrans du système, quatre cas en cartes, avant et après                                                                      |
| 6   | Méthode                                    | Quatre étapes, puis l'architecture complète, repliée (« Pour les curieux »)                                                                           |
| 7   | Ce qui ne changera jamais                  | Données en Suisse, décision, propriété du système                                                                                                     |
| 8   | Fondateur                                  | Photo et numéro direct                                                                                                                                |
| 9   | Questions                                  | Les mêmes réponses alimentent le FAQPage                                                                                                              |
| 10  | Appel final                                | Réservation, téléphone, e-mail                                                                                                                        |

Sur téléphone, une barre fixe (appeler, réserver) apparaît après la journée et s'efface devant l'appel final. Un appel plutôt que WhatsApp : la page promet que les données restent en Suisse.

**Une seule règle sur ce qui part seul**, dite partout de la même façon : les réponses et les relances partent seules, une offre attend l'accord du client, et c'est lui qui fixe la limite (« Vous choisissez ce qui part seul et ce qui attend votre accord »). Les 90 jours comptent toujours depuis la mise en service.

**Valeurs variables**

| Variable                              | Valeur  | Effet                                                       |
| ------------------------------------- | ------- | ----------------------------------------------------------- |
| `capaciteMensuelle`, `prochainePlace` | `null`  | Phrases de capacité masquées                                |
| `garantieActive`                      | `true`  | Bloc 4, ligne du premier écran et question FAQ affichés     |
| `prixAuditPublic`                     | `false` | Prix de l'audit masqués partout (non validés le 02.12.2026) |
| `photoFondateur`                      | `true`  | Photo du bloc 8                                             |

**Le formulaire de diagnostic** n'est plus sur l'accueil. Sur les pages intérieures, il ne s'affiche que si `RESEND_API_KEY` et `MAIL_FROM` existent au moment du build ; sinon la réservation, le téléphone et l'e-mail le remplacent, pour que personne ne remplisse sept champs avant de voir une erreur. Le remettre : ajouter la clé dans Vercel, redéployer.

## 4. Visuels (`public/visuels/`)

| Fichiers                                                                          | Où           | Origine                                                                                                           |
| --------------------------------------------------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------- |
| `journee-{soir,matin,signature,retour,samedi}` (1080 et 720 px, AVIF, repli WebP) | Bloc 2       | Images générées : trois par l'API Higgsfield, deux par Nano Banana. Mention « Images d'illustration » sur la page |
| `ecran-planning`, `ecran-planning-mobile`, `ecran-technicien`                     | Bloc 5       | Vraies captures de la version de démonstration, données fictives, dit sous l'image                                |
| `cas-*`, `securite`                                                               | Blocs 5 et 7 | Images générées le 30.11 et le 01.12.2026 (API Higgsfield)                                                        |
| `fondateur-detoure.webp`                                                          | Bloc 8       | Vraie photo de Tanguy (son site personnel), seul le fond est retiré                                               |
| `objets/`, `ciel/`                                                                | Partout      | Calculés par `npm run objets`                                                                                     |

Remplacer un visuel : déposer le WebP avec le même nom, pousser. La liste est lue au build (`vite.config.ts`). Prompts dans `scripts/visuels.json`, génération par `npm run visuels -- generer <dossier> [noms]` (clé `HF_CREDENTIALS` dans `.env.local`, jamais committée). Le solde de l'API Higgsfield était épuisé le 27.12.2026.

## 5. Pages intérieures

Même système (aube, X de verre, étiquette en pastille), textes inchangés. L'accueil anglais garde ses anciens textes, dont la promesse « Nothing leaves the building », plus stricte que l'offre actuelle (serveur sur place ou datacenter suisse) : à réécrire avec la version anglaise du nouvel accueil. `/pme` et `/en/smes` redirigent (301) vers les accueils.

Quand un texte de l'accueil change : mettre à jour `public/llms.txt`, la date dans `scripts/sitemap.ts` (puis `npm run sitemap`), et `npm run og` si c'est un titre.

## 6. Points légaux

Corrigés le 30.11.2026 :

- **Mentions légales** : hébergeur Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (adresse relevée sur la page légale de Vercel), au lieu de Cloudflare.
- **Mentions légales** : la phrase sur les logos des clients affichés avec leur accord est retirée, plus aucun logo n'étant affiché.
- **Pied de page** : « Agents hébergés en Suisse. » (le site lui-même est servi par Vercel, société américaine).
- **Politique de confidentialité** : les en-têtes de sécurité qu'elle annonce sont de nouveau envoyés (`vercel.json`).

Gardés tels quels, à trancher par vous :

- **Politique de confidentialité, section 5** : « les documents traités par l'IA restent sur la machine installée dans leurs locaux et ne transitent pas par ce site ni par LX Studio ». La nouvelle offre prévoit aussi un serveur dédié en datacenter suisse : la phrase ne couvre pas ce cas. Le texte juste dépend de qui exploite ce serveur ; je ne l'ai pas inventé.
- **Consentement du formulaire** : texte inchangé.

## 7. À confirmer par Tanguy

- L'accord écrit de chaque client affiché dans le bandeau.
- La phrase « Vous choisissez ce qui part seul et ce qui attend votre accord » (bloc 7). Elle remplace « Les agents préparent, votre équipe valide », qui contredisait « Chaque demande reçoit sa réponse dans l'heure ».
- La politique de confidentialité, en français et en anglais, déclare maintenant cal.com (Cal.com, Inc., San Francisco, données traitées aux États-Unis d'après sa propre politique, lue le 27.12.2026). Une réservation hébergée en Suisse ou en Europe collerait mieux à la promesse du site.
- Trois réponses de la FAQ suivent maintenant le choix d'hébergement (chez le client ou dans un datacenter suisse) : matériel, connexion, disparition de LX Studio.
- Les cas 1 à 3 et 5 et la garantie ont été validés le 02.12.2026 ; leurs textes ont été raccourcis en « avant » et « après », sans fait nouveau.
- De vrais avis clients signés : c'est la preuve qui manque encore par rapport à Novextra. Rien n'est inventé à la place.

## 8. Les trois chiffres du bloc 3 : sources vérifiées le 30.11.2026

- **AXA (41 %)** : la page s'ouvre, communiqué du 09.07.2026. Phrase relevée : « 41% des entreprises citent toujours la pénurie de main-d'œuvre comme leur principal défi ». Échantillon : 336 PME d'au moins cinq personnes, Suisse alémanique et romande (Sotomo, mars 2026). Le texte du site dit « des PME suisses » : c'est l'échantillon de l'étude. La phrase a été lue sur une page tronquée : la relire une fois sur la page.
- **SECO (plus de 60 %)** : le lien mène à un communiqué du SECO du 31.03.2026 sur un tableau de bord de la charge réglementaire, et non au baromètre lui-même. Phrase relevée : « plus de 60 % des entreprises estimaient subir une charge administrative plutôt élevée ou élevée en 2022 ». Le chiffre et l'année sont justes ; le site écrit « jugent » au présent pour une donnée de 2022 (la source affichée porte bien 2022). Nouvelles données annoncées pour début 2027.
- **Harvard Business Review (7 fois)** : le corps de l'article est réservé aux abonnés. Les reprises publiques de l'article (par exemple CustomerThink et SmartCompany) donnent la même chose : sur 1,25 million de demandes reçues par 42 entreprises américaines, celles qui répondaient dans l'heure avaient près de sept fois plus de chances de qualifier la demande que celles qui attendaient une heure de plus. Le chiffre et « étude menée aux États-Unis » tiennent ; la source affichée reste l'article de HBR.

## 9. Vérifications

`npm run verif` (Chromium) et `npm run verif:webkit` (moteur de Safari), sur le build servi par wrangler : accueil à 360, 390, 820 et 1440 px, quinze pages intérieures, passage d'une page à l'autre et retour, téléphone à l'horizontale, tablette tournée menu ouvert, menu au clavier, mouvement réduit, page sans script, redirections, 404, fichiers publics. Le 27.12.2026 : tout passe dans les deux moteurs, zéro tiret long sur 27 pages, contrôle au doigt dans Safari sur un iPhone simulé (iOS 26.1).

Une relecture indépendante (agent QA) a trouvé treize défauts, tous corrigés le même jour ; les plus gênants sont entrés dans la recette.

Lighthouse 13.5 sur le même build : accueil mobile 92 à 96 selon les passages (LCP 2,4 à 3,0 s), /fiduciaires 95, bureau 100 ; accessibilité 100, SEO 100, aucun blocage, CLS 0. Bonnes pratiques 100 sur mobile, 96 sur bureau : les lueurs du ciel sont étirées exprès.

Le 30.12.2026, les textes sont sortis du chunk principal, qui passe de 169,8 à 119,6 ko gzip (`docs/i18n.md`, « Poids »). La recette contrôle les textes que chaque page télécharge et le retour à la normale après une coupure réseau. Lighthouse mobile, ancienne et nouvelle version en alternance : accueil 92 puis 93 (médiane de cinq passages), /fiduciaires et un article 95, sans changement (médiane de trois).

Pas testé : un vrai téléphone (iPhone ou Android), un lecteur d'écran, Firefox, l'envoi réel du formulaire (clé manquante).
