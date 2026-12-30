# Vérification du site

Scripts Playwright, à lancer depuis la racine du dépôt contre le build servi en local. `VERIF.md`
décrit la recette de la version d'octobre 2026 ; celle du site en place est dans `REFONTE.md`.

```bash
npm run build
npx wrangler dev --port 4173        # dans un autre terminal (jamais `vite dev` sur cette machine) ;
                                    # à relancer après chaque build
npx playwright install chromium webkit   # une seule fois
npm run verif                       # Chromium : accueil sur quatre écrans (une capture par bloc),
                                    # journée, cartes, menu au clavier, questions ; pages
                                    # intérieures ; mouvement réduit ; page sans script ;
                                    # coupure réseau ; redirections ; 404 ; fichiers publics ;
                                    # textes téléchargés par chaque page. Sortie 1 si un contrôle
                                    # échoue, captures dans verif/captures/chromium/
npm run verif:webkit                # la même recette dans WebKit, le moteur de Safari
BASE_URL=http://localhost:4173 npm run verif:dashes -- --pages
                                    # tirets longs et demi-cadratins : fichiers sources puis texte
                                    # rendu de chaque page (sortie 1 s'il en reste)
```

Variables : `BASE_URL` (défaut `http://localhost:4173`), `OUT_DIR` (défaut `./verif/captures`).

Lighthouse (mobile, sur l'accueil et sur /fiduciaires) :

```bash
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx -y lighthouse@13.5.0 http://localhost:4173/ --output=html --output=json --output-path=./verif/captures/lighthouse-accueil --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx -y lighthouse@13.5.0 http://localhost:4173/fiduciaires --output=html --output=json --output-path=./verif/captures/lighthouse-fiduciaires --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo
```

Les captures (`verif/captures/`) ne sont pas versionnées.

Autres générateurs :

- `npm run objets` : les objets en verre et en satin et les lueurs du ciel
  (`public/visuels/objets`, `public/visuels/ciel`), à relancer si `verre/glsl.ts` change.
- `npm run og` : les images de partage (`public/og/*.jpg`), à relancer quand un titre change.
- `npm run dossier:pdf` : le dossier sécurité (`public/dossier-securite-lx-studio.pdf`) depuis
  `src/content/ia/securite.ts`, à relancer quand le contenu ou la version change.
