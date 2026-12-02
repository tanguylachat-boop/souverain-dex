# Refonte 2027 de lxstudio.ch

Branche `refonte-2027`. La production (lxstudio.ch) ne bouge pas tant que la PR n'est pas fusionnée. L'adresse de la prévisualisation Vercel est dans la PR.

Le brief appliqué est celui du 30.11.2026 (« Brief Claude Code : refonte de lxstudio.ch »).

## 1. Ce qui est fait

### Phase 1 : système de design, en-tête, pied de page, accueil

- **Jetons** dans un seul fichier : `src/styles/tokens.css` (encre, papier, blanc, gris, filet, signal, plus `#1A2147` pour le survol du bouton principal), tailles de texte, grille de 12 colonnes, espacements, rayon, bouton, apparition.
- **Polices** auto-hébergées : Source Serif 4 (400, 600) et Inter (400, 500), sous-ensemble latin, licence OFL dans `public/fonts/`. Chiffres tabulaires activés.
- **Une seule animation** : apparition au défilement (opacité, 12px, 400ms, une fois), coupée par `prefers-reduced-motion`.
- **En-tête** fixe 72px, menu plein écran sur fond encre en mobile, **pied de page** encre avec le nom centré, quatre colonnes et la ligne « LX Studio, Bassecourt, Jura. Hébergement en Suisse. ».
- **Accueil** : les 13 blocs, un commit par bloc (`git log --oneline` : `feat(home): block 1` à `block 13`). Textes du brief, sans reformulation. Contenu et valeurs variables dans `src/content/home.ts`, composants dans `src/components/ia/home/`.
- **Référencement** : titre et description du brief, Open Graph et Twitter, nouvelle `og/accueil.jpg` (fond encre, H1 en Source Serif 4 papier, « LX Studio » en bas à gauche), canonique, hreflang, balises geo et locales `fr_CH` / `en_GB` gardées. Données structurées : `FAQPage` tiré du bloc 12 et `ProfessionalService` (adresse, téléphone, zone desservie) avec la nouvelle description. Un seul H1, aucun saut de niveau de titre.

### Phase 2 : le même système sur les autres pages

`/fiduciaires`, `/administrations`, `/pme`, `/securite`, `/ressources` et ses articles, pages légales, 404, écran d'erreur, et les pages anglaises. Leurs textes ne changent pas.

Retiré du site : la nappe animée (WebGL), la machine animée du premier écran, les icônes dessinées, les titres révélés mot à mot, la parallaxe, les boutons magnétiques, le bouton de retour en haut et l'ancienne feuille de style (2 982 lignes). Le CSS livré passe de 11 Ko à 6,7 Ko compressés.

### Corrections du 30.11.2026, après relecture

- Cas 4 (concession automobile) : Intervention et Résultat ramenés aux faits du salon (voir 6.1).
- Mentions légales FR et EN : hébergeur Vercel Inc. (et non plus Cloudflare), phrase sur les logos clients retirée, date de mise à jour.
- En-têtes de sécurité : depuis le passage sur Vercel, seul HSTS était envoyé, alors que la politique de confidentialité annonce aussi la protection contre l'inclusion dans un cadre et la politique de référent. Ils sont maintenant déclarés dans `vercel.json` (avec `noindex` sur les PDF du dossier et le cache long des polices). `public/_headers` ne sert plus qu'à l'aperçu local.
- Pied de page : « Agents hébergés en Suisse. » au lieu de « Hébergement en Suisse. », pour ne pas laisser croire que le site lui-même est hébergé en Suisse.
- Meta description raccourcie à 157 caractères (fin « Jura, Suisse romande. » retirée, la région reste dans le titre).
- Formulaire : le message d'erreur du dernier champ suit son libellé sur l'accueil (« Décrivez le service en quelques mots. ») ; le champ « Nombre de collaborateurs » vide affichait « Required » en anglais sur toutes les pages (bug antérieur), il affiche maintenant « Choisissez une taille d'équipe. ».
- `public/llms.txt` (le résumé lu par les assistants IA) : aligné sur la nouvelle page d'accueil, clients non nommés. Les noms et logos des clients sont retirés du site et du code envoyé au navigateur (`CREDIBILITY`, `public/logos/`).
- Visuels : six visuels en place (voir 3), tous en version premium par l'API Higgsfield. Le premier écran a changé le 01.12.2026 : une personne et ses trois ombres remplacent l'atelier. Reste la photo du fondateur.

### Phase 3 : pas commencée

La version `/en` de la nouvelle page d'accueil attend la validation du français, comme le prévoit le brief.

## 2. Valeurs encore à `null` (src/content/home.ts)

| Variable | Valeur | Effet sur la page |
|---|---|---|
| `capaciteMensuelle` | `null` | La phrase « Nous installons … entreprises par mois. » est masquée |
| `prochainePlace` | `null` | La phrase « Prochaine place : … » est masquée |
| `garantieActive` | `true` | L'encadré « Garantie 90 jours » et la question FAQ « Et si ça ne marche pas chez nous ? » sont affichés |
| `prixAuditPublic` | `false` | Le tableau des prix de l'audit (bloc 8) et la question FAQ « Combien ça coûte ? » sont masqués, aussi dans le FAQPage et llms.txt (prix non validés le 02.12.2026) |
| `photoFondateur` | `false` | Le bloc 11 affiche le texte seul sur 8 colonnes |

## 3. Visuels (public/visuels/)

| Fichier | Ratio | Où | État |
|---|---|---|---|
| `hero.webp` | 4:5 | Bloc 1, à droite (sous le texte en mobile) | Version premium (API Higgsfield), refaite le 01.12.2026 |
| `cas-sanitaire.webp` | 3:2 | Cas 1 | Version premium (API Higgsfield) |
| `cas-techniciens.webp` | 3:2 | Cas 2 | Version premium (API Higgsfield) |
| `cas-boissons.webp` | 3:2 | Cas 3 (visible une fois le cas ouvert) | Version premium (API Higgsfield), 01.12.2026 |
| `cas-automobile.webp` | 3:2 | Cas 4 (visible une fois le cas ouvert) | Version premium (API Higgsfield), 01.12.2026 |
| `securite.webp` | 3:2 | Bloc 10, à droite du texte | Version premium (API Higgsfield) |
| `fondateur.webp` | 4:5 | Bloc 11 | Manquant : texte seul tant qu'il n'y a pas de vraie photo |

**Comment les visuels sont faits.** Ce sont des images générées, pas des photos : ni banque d'images, ni photos des clients. Aucun visage reconnaissable, aucun texte lisible, aucun logo, aucun écran allumé.

- **Version premium, retenue le 30.11.2026 au soir** (direction « lumière et matières » choisie par Tanguy) : lieux suisses contemporains, béton, chêne, verre, lumière du jour, rappels bleu nuit. Générée par l'API Higgsfield avec le SDK officiel : `npm run visuels -- generer <dossier> [noms]` (prompts dans `scripts/visuels.json`, modèle `marketing-studio/image/flare`, qualité `max`, 2K, deux versions par visuel, la meilleure retenue). La clé est `HF_CREDENTIALS` dans `.env.local`, jamais committée. Facturation au jeton, le coût exact se lit dans la console Higgsfield. Le premier écran est généré en 3:4 (ce modèle n'a pas de 4:5) puis recadré par le haut.
- **Le premier écran, refait le 01.12.2026.** L'atelier de mécanique parlait à l'industrie, un secteur sans étude de cas sur le site, et Tanguy l'a trouvé trop ciblé. Les pages d'accueil de McKinsey, BCG, Bain et Pictet, vues le même jour, ne montrent aucun lieu de travail : un titre, puis une idée (image abstraite, gyroscope en équilibre sur l'eau, ciel d'orage chez Pictet) ou de vraies personnes. L'image porte donc l'idée du titre, « comme si vous étiez 30 » : une personne vue de dos qui projette trois ombres. Deux idées ont été générées en deux versions chacune (une chaise seule, une personne). La personne est en ligne : c'est la plus lisible à la taille affichée.
- **Coût** : 0,26 USD l'image à ce réglage. Le solde de l'API s'était épuisé après les 8 premières images (30.11.2026) ; boissons, automobile et le nouveau premier écran ont été générés le 01.12.2026, après recharge. Le compte API sert aussi à d'autres productions : son solde baisse aussi sans ce script.
- **Première version**, plus utilisée nulle part : générée avec Figma (GPT Image 2.5) d'après les descriptions de l'annexe A. Originaux dans le fichier Figma « LX Studio visuels site 2027 ».

Contrôles faits sur les versions premium, en gros plan : écrans des machines unis, marquages minuscules illisibles (clavier des commandes numériques, ports du commutateur, étiquettes de la pompe), aucun logo sur le portable, le téléphone ou le serveur. Le téléphone du cas 2 a trois objectifs, comme beaucoup de modèles récents, sans marque. Visuels du 01.12.2026 : la personne est vue de dos, sans visage ni logo sur les vêtements ; camion blanc sans marque, plaque minuscule illisible ; bouteilles et caisses sans étiquette ; voiture sans logo, ni sur la calandre ni sur les jantes ; code QR flou au premier plan.

**Deux fichiers par visuel.** `nom.webp` en plein format (1024 px de large en 4:5, 1536 px en 3:2) et `nom-640.webp` (4:5) ou `nom-800.webp` (3:2) pour les écrans étroits ; le navigateur choisit selon la largeur affichée (`srcset` et `sizes`, `src/components/ia/ds.tsx`). Le petit fichier est facultatif.

Pour remplacer un visuel : déposer le fichier WebP avec ce nom exact dans `public/visuels/` (et son petit fichier, ou supprimer l'ancien petit fichier), pousser. La liste des fichiers est lue au build (`vite.config.ts`). Pour la photo du fondateur, passer aussi `photoFondateur` à `true`. Les textes `alt` décrivent les images livrées (`src/content/home.ts`).

## 4. Écarts par rapport au brief, et pourquoi

1. **En-tête mobile.** Le brief dit « nom à gauche, bouton à droite ». À 390px, le nom, le bouton principal et un bouton de menu demandent environ 380px pour 342px disponibles. Sous 600px, le bouton de droite est donc « Menu » ; le bouton principal est dans le menu plein écran et dans le premier écran. Dès 600px, le bouton principal est à côté de « Menu ». Dès 1024px, l'en-tête complet.
2. **Le bouton de l'en-tête ouvre cal.com**, comme le bouton du premier écran (avant : le formulaire `#diagnostic`).
3. **Marge intérieure des boutons à 16px sous 480px** (brief : 28px), pour que « Réserver un diagnostic de 30 minutes » tienne sur une ligne à 390px.
4. **Numéros de section dessinés par la feuille de style**, non lus par les lecteurs d'écran : le brief les dit décoratifs. Le rouge `--signal` sur `--encre` (bloc 9) n'atteint que 3,9:1, sous le seuil AA de 4,5:1 pour un texte de 13px ; comme décoration, il en est exempté. Sur le papier, 4,56:1.
5. **Bordure des champs de formulaire en `--gris`** et non en `--filet` : le filet sur blanc fait 1,4:1, trop pâle pour délimiter un champ (WCAG 1.4.11 demande 3:1). Une erreur se lit dans son texte et dans une bordure encre de 2px, sans rouge (`--signal` est réservé à ses trois usages).
6. **Placement des visuels**, que le brief ne précise pas : chaque visuel de cas à droite de son cas (colonnes 9 à 12), à l'intérieur du `<details>` pour les cas 3 et 4 ; le visuel sécurité à droite du texte du bloc 10. Sur tablette, le visuel du premier écran est limité à 560px de large.
7. **Étiquette en guise de titre** pour les blocs sans H2 (08 fondateur, 09 questions fréquentes), pour garder une hiérarchie de titres sans saut.
8. **Étapes du bloc 8** : titres en H3 sans le point final (« Diagnostic » au lieu de « Diagnostic. »).
9. **Bloc 9** : « Ce qui est compris » est un H3. Si `garantieActive` passe à `false`, l'encadré disparaît mais le bouton reste. Le H2 du bloc (« … nous travaillons sans être payés. ») reste lui aussi : il promet déjà la garantie.
10. **Formulaire de l'accueil** : messages de succès et d'erreur passés du « je » au « nous » (règle de la section 3), libellé du dernier champ changé. Le message quand ce champ est vide suit le libellé (« Décrivez le service en quelques mots. »). Le mail que vous recevez dit désormais « Tâche ou service qui prend le plus de temps ».
11. **Typographie** : une espace insécable est posée au rendu avant ? ! : ; pour qu'aucun signe ne commence une ligne. Les textes ne changent pas.
12. **Meta description** : celle du brief faisait 179 caractères ; Google coupe vers 155 à 160. Elle est raccourcie à 157 en retirant « Jura, Suisse romande. » (la région reste dans le titre et les balises geo).
13. **Accueil anglais (/en)** jusqu'à la phase 3 : ses textes actuels dans le nouveau système. Les logos clients sont retirés comme sur l'accueil français, la vidéo de démo garde ses commandes natives (aucune lecture automatique), la ligne de confiance devient un bandeau de faits. L'en-tête anglais a trois liens (Method, Security, Insights) : pas d'« études de cas » tant que l'accueil anglais n'en a pas.
14. **/pme n'est plus liée** ni dans le menu ni dans le pied de page (le brief ne garde que fiduciaires et administrations, sous « Secteurs réglementés »). Elle recoupait la nouvelle page d'accueil. Décidé par Tanguy le 01.12.2026 : `/pme` redirigée (301) vers l'accueil et `/en/smes` vers `/en`. Les deux pages sont retirées du plan du site, de llms.txt, des liens, des paires de langues et des données structurées, avec leurs images de partage.
15. **Images de partage** : toutes redessinées dans le nouveau style, pas seulement `og/accueil.jpg`, pour retirer les dégradés.
16. **Pages intérieures** : leurs textes parlent encore au « je » et de « l'IA locale installée chez vous » (par exemple « Moi, je vous livre les pièces saisies. » sur /fiduciaires). Le brief demande de ne pas les réécrire en phase 2. Même chose pour le PDF du dossier sécurité (ancienne mise en page) et la partie anglaise de `public/llms.txt`. À planifier.
17. **Contenus devenus inutilisés**, gardés pour la phase 3 : l'ancien premier écran français dans `src/content/ia/home.ts`. Les références clients (`CREDIBILITY`) et les logos ont été supprimés.
18. **Pied de page** : « Agents hébergés en Suisse. » au lieu de « Hébergement en Suisse. » (voir 5).
19. **`public/llms.txt`** reprend les textes de l'accueil, prix de l'audit et garantie compris : si l'un d'eux change, le mettre à jour aussi.
20. **Style des visuels** : l'annexe A demandait une photographie documentaire, sombre et désaturée. Après un premier essai dans ce style, Tanguy a demandé des images « hyper premium » et a choisi la direction « lumière et matières » (voir 3). Les visuels des cas sont des images d'illustration placées à côté de cas réels : un lecteur peut les prendre pour des photos des clients. Aucune mention « image d'illustration » n'est ajoutée, le brief n'en prévoit pas : à décider. Depuis le 01.12.2026, le premier écran ne montre plus un lieu mais l'idée du titre (voir 3).
21. **Tous les visuels en chargement différé, premier écran compris** : en mobile, il est sous le pli et le plus grand élément du premier écran est le titre, que l'image ralentissait (Lighthouse mobile 94 ou 95 en chargement immédiat, 95 sur trois passages en différé). Sur desktop, il reste l'élément le plus grand et s'affiche à 0,6 s.
22. **Bandeau des clients sous le premier écran (02.12.2026, demande de Tanguy)** : les logos défilent en boucle, pause au survol, posés avec le mouvement réduit. C'est la seule animation continue du site, le brief n'en prévoyait qu'une (l'apparition). Logos passés en encre, d'une seule couleur, sauf ceux du groupe Facchinetti et de Taxi D'Andrea, gardés tels quels à la demande de Tanguy (le logo officiel de Facchinetti porte les marques BMW, MINI et BMW Motorrad ; celui de Taxi D'Andrea vient de son site, `~/dev/taxi-dandrea`). Les clients sans logo fourni (Oasis Drink, Jura Concierge, 11 Football Performance) sont écrits en capitales. Liste tirée des notes clients et des sites clients hébergés sur Vercel. La phrase « Par discrétion, nos clients ne sont pas nommés. » est retirée : elle contredisait le bandeau. **Avant la mise en production, chaque client affiché doit avoir donné son accord.**
23. **Mobile en cartes (02.12.2026, demande de Tanguy)** : sous 768px, les services, les études de cas, les chiffres, la méthode et la sécurité deviennent des cartes qui défilent de côté (CSS scroll-snap, sans script), la carte suivante dépasse pour inviter au geste. À 390px, l'accueil passe de 15'242 à 11'829 px (de 18 à 14 écrans). Les études de cas, sur tous les écrans, montrent le visuel, le titre et le résultat ; la situation et l'intervention se déplient (le brief dépliait les deux premiers cas en entier).
24. **Bloc 4 devenu l'architecture (02.12.2026, deux demandes de Tanguy)** : étiquette « L'architecture », titre « Le système qui fait vraiment avancer votre entreprise. » et un chapeau. Un panneau encre montre quatre couches reliées par des flux animés : vos logiciels (huit familles, aucun nom de marque), le cœur (modèle d'IA hébergé en Suisse, mémoire d'entreprise marquée RAG qui « indexe », orchestrateur), un agent par service en onglets ARIA (Vente, Bureau, Communication, Direction et l'agent d'audit), vos équipes avec leurs accès (Direction, Bureau, Vente, Terrain). Une visite guidée passe d'un agent à l'autre toutes les 3,5 s tant que personne n'a cliqué, seulement quand le schéma est à l'écran ; les couches montent l'une après l'autre ; rien ne bouge avec le mouvement réduit. Six raisons suivent, en cartes à faire glisser sur mobile. Textes nouveaux, à valider par Tanguy : le titre, le chapeau, les libellés du schéma, le texte de l'agent d'audit (repris du contrôle mensuel), les accès par rôle (exemples) et les six raisons ; les textes des quatre autres agents sont ceux du brief. L'ancien agent « Chaque employé » devient la couche « Vos équipes ».

## 5. Points légaux

Corrigés le 30.11.2026 :

- **Mentions légales** : hébergeur Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (adresse relevée sur la page légale de Vercel), au lieu de Cloudflare.
- **Mentions légales** : la phrase sur les logos des clients affichés avec leur accord est retirée, plus aucun logo n'étant affiché.
- **Pied de page** : « Agents hébergés en Suisse. » (le site lui-même est servi par Vercel, société américaine).
- **Politique de confidentialité** : les en-têtes de sécurité qu'elle annonce sont de nouveau envoyés (`vercel.json`).

Gardés tels quels, à trancher par vous :

- **Politique de confidentialité, section 5** : « les documents traités par l'IA restent sur la machine installée dans leurs locaux et ne transitent pas par ce site ni par LX Studio ». La nouvelle offre prévoit aussi un serveur dédié en datacenter suisse : la phrase ne couvre pas ce cas. Le texte juste dépend de qui exploite ce serveur ; je ne l'ai pas inventé.
- **Consentement du formulaire** : texte inchangé.

## 6. Annexe B : à confirmer avant la mise en production

**Réponses de Tanguy le 02.12.2026, avant la mise en production** : cas 1 à 3 conformes, cas 5 vrai, garantie 90 jours validée. Prix de l'audit non validés pour la publication : masqués (`prixAuditPublic: false`). `capaciteMensuelle` et `prochainePlace` restent à `null`.

1. **Cas 1 à 4, lignes Situation et Résultat.** Le cas 4 est corrigé d'après le bilan du salon (projet LX Salon) : les QR étaient surtout ceux des conseillers et des affiches BMW et MINI, seules les deux voitures exposées avaient leur propre QR ; bilan du 25.10 : 58 personnes ont scanné, 6 contacts, 3 essais. Intervention : « Un code QR sur les affiches et sur les voitures exposées, qui ouvre la fiche du modèle et enregistre le contact du visiteur. » Résultat : « À la fin du salon, les vendeurs ont la liste des contacts et le véhicule qui intéressait chacun. » Les cas 1 à 3 restent à relire avec la réalité de chaque client.
2. **Cas 5** : la liste des fonctions vraiment tenues par des agents chez LX Studio. Votre configuration indique que le serveur de l'agent de prospection (Hermes) est compromis depuis le 07.09 et doit être éteint : s'il ne tourne pas, la phrase « Chaque matin, les messages de prospection … sont prêts » n'est pas vraie aujourd'hui.
3. **`capaciteMensuelle` et `prochainePlace`.**
4. **Le texte de la garantie 90 jours**, qui vous engage contractuellement (bloc 9 et FAQ).
5. **L'affichage public des prix de l'audit** (CHF 1'500, 3'500, 7'500), dans le bloc 8 et dans la FAQ.

## 7. Bloc 7 : sources vérifiées le 30.11.2026

- **AXA (41 %)** : la page s'ouvre, communiqué du 09.07.2026. Phrase relevée : « 41% des entreprises citent toujours la pénurie de main-d'œuvre comme leur principal défi ». Échantillon : 336 PME d'au moins cinq personnes, Suisse alémanique et romande (Sotomo, mars 2026). Le texte du site dit « des PME suisses » : c'est l'échantillon de l'étude. La phrase a été lue sur une page tronquée : la relire une fois sur la page.
- **SECO (plus de 60 %)** : le lien mène à un communiqué du SECO du 31.03.2026 sur un tableau de bord de la charge réglementaire, et non au baromètre lui-même. Phrase relevée : « plus de 60 % des entreprises estimaient subir une charge administrative plutôt élevée ou élevée en 2022 ». Le chiffre et l'année sont justes ; le site écrit « jugent » au présent pour une donnée de 2022 (la source affichée porte bien 2022). Nouvelles données annoncées pour début 2027.
- **Harvard Business Review (7 fois)** : le corps de l'article est réservé aux abonnés. Les reprises publiques de l'article (par exemple CustomerThink et SmartCompany) donnent la même chose : sur 1,25 million de demandes reçues par 42 entreprises américaines, celles qui répondaient dans l'heure avaient près de sept fois plus de chances de qualifier la demande que celles qui attendaient une heure de plus. Le chiffre et « étude menée aux États-Unis » tiennent ; la source affichée reste l'article de HBR.

## 8. Vérifications faites

Sur le build local servi par wrangler (jamais de serveur de développement) :

- `npm run typecheck` : aucune erreur. `npm run lint` : aucune erreur, 13 avertissements du type `react-refresh/only-export-components` (même nature que ceux d'avant).
- `npm run build` : réussi.
- 29 pages (liste de `verif/dashes.mjs`) : statut 200, langue, un seul titre, description de 50 à 160 caractères, canonique, hreflang avec x-default, JSON-LD valide, un seul H1, aucun saut de niveau de titre. Accueil : aucun « IA » dans les H1, H2 et H3.
- Formulaire de diagnostic envoyé vide, sur l'accueil et sur /fiduciaires : un message en français sous chaque champ, celui du dernier champ accordé à son libellé.
- Tirets longs : 80 fichiers et 29 pages rendues, zéro.
- Lighthouse mobile 13.5.0 (trois passages) : accueil performance 95, accessibilité 100, bonnes pratiques 100, SEO 100 ; LCP 2,4 s, CLS 0, TBT 0. /fiduciaires : 95, 100, 100, 100.
- Avec les visuels premium (trois passages) : accueil mobile 95, 100, 100, 100 ; LCP 2,6 s (élément : le H1), CLS 0, TBT 0. Desktop : 100, 100, 100, 100, LCP 0,6 s (élément : le visuel du premier écran). Fichier servi vérifié à 390 px (écran 3x : plein format) et à 1440 px (écran 2x : plein format pour le hero, `-800` pour les cas et la sécurité), aucune erreur de console.
- Avec les six visuels premium et le nouveau premier écran (01.12.2026, trois passages) : accueil mobile 95, 100, 100, 100 ; LCP 2,5 s (élément : le H1), CLS 0, TBT 0. Desktop : 100, 100, 100, 100, LCP 0,5 s (élément : le visuel du premier écran). Fichiers servis vérifiés à 390 et 1440 px, aucune erreur de console. Tirets longs : 81 fichiers et 29 pages, zéro.
- `npm run visuels` : sans clé, il s'arrête sans rien envoyer ; avec la clé, 8 images générées et téléchargées ; solde épuisé, l'échec est affiché avec la raison donnée par l'API. Le 01.12.2026 : deux fois 8 demandes refusées faute de solde (rien de facturé), puis 8 sur 8 après recharge.
- Après la redirection de `/pme` (01.12.2026) : `/pme` et `/en/smes` répondent 301 ; 27 pages vérifiées, zéro tiret long ; aucune erreur de console sur `/`, `/en`, `/fiduciaires`, `/en/fiduciaries` et `/securite` ; plan du site à 23 adresses.
- Cartes mobiles et bandeau des clients (02.12.2026) : Lighthouse mobile 96, 100, 100, 100 (deux passages, LCP 2,5 s, CLS 0), desktop 100 partout ; aucun défilement latéral à 360, 390, 430, 768, 1024 et 1440 px (un texte réservé aux lecteurs d'écran sortait du carrousel des chiffres, corrigé) ; aucune erreur de console ; 27 pages sans tiret long.
- Largeurs 390, 768, 1024 et 1440 : aucun débordement horizontal, aucune erreur de console. Premier écran à 390 × 844 : étiquette, H1, sous-titre et bouton visibles sans défiler.
- Clavier : lien d'évitement en premier, menu mobile (focus dans le menu, boucle, Échap, retour du focus sur « Menu »), ancres arrêtées sous l'en-tête fixe, `<details>` natifs, contour de focus de 2px.
- Mouvement réduit : aucun élément masqué.
- Couleurs calculées sur toute l'accueil : uniquement les jetons (papier, encre, blanc, gris, filet, transparent) ; aucune ombre, aucun dégradé, aucune image de fond, aucun flou.

## 9. Ce qui n'a pas été testé

- **Un vrai téléphone** (Safari iOS, Chrome Android) : seulement l'émulation Chromium. `verif/shots.mjs` et `verif/webkit.mjs` visent encore l'ancien design (classes `ia-*`) et n'ont pas été relancés.
- **L'envoi réel du formulaire** : la clé `RESEND_API_KEY` manque en production et la prévisualisation n'en a pas ; un envoi y affiche le message d'erreur avec le téléphone et l'e-mail.
- **Lighthouse sur la prévisualisation Vercel** (protégée par l'authentification Vercel) : mesures faites sur le build local.
- **Les visuels sur un vrai téléphone** : vus en émulation Chromium seulement.
- **La photo du fondateur** : absente, la mise en page du bloc 11 avec photo n'a pas été vue.
