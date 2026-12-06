# Site HYGI3D (hygi3d.fr)

Site vitrine et SEO local de HYGI3D : dératisation, désinsectisation, désinfection. Agence à Villiers-Saint-Frédéric (78), intervention Yvelines / Île-de-France et Lyon. Langue : français, vouvoiement des visiteurs.

## Technique
- Générateur : Eleventy 3 (`npm run build` → `_site/`). Pas d'autre dépendance.
- Déploiement : Netlify, automatique à chaque push sur `main` (voir `netlify.toml`). Ne jamais pousser un build cassé : lancer `npm run build` avant chaque commit.
- Données : `src/_data/site.json` (coordonnées, mentions légales, note Google), `services.json`, `cities.json` (codes postaux et intercommunalités issus de la base officielle `@etalab/decoupage-administratif`), `faq.json`.
- Pages villes : générées depuis `cities.json` par `src/zones/ville.njk` (FAQ par ville dans `zones.11tydata.js`).
- Articles : un fichier Markdown par article dans `src/blog/`, front matter : `title`, `description` (150-160 caractères), `date` (AAAA-MM-JJ), `service` (deratisation | punaises-de-lit | cafards | desinfection), `image` (une des images de `src/assets/img/`), `imageAlt`, et facultatif `ville`, `h1`.
- Sitemap, robots.txt et llms.txt sont générés automatiquement.
- Formulaires (devis, candidature) : Netlify Forms (gratuit sur l'offre à crédits), envoi en JavaScript avec repli sur un e-mail pré-rempli. Page de remerciement `/merci/` (noindex).
- Polices hébergées dans `src/assets/fonts/` ; photos servies en WebP par un transform Eleventy (les JPG restent pour og:image).
- Mesure : formulaire caché Netlify « clics » (clics sur tel: et sms:, page + emplacement) ; champ « origine » dans le devis. Lien court `/avis` (redirection dans netlify.toml, imprimé en QR code) : changer seulement la destination quand la fiche Google sera récupérée.
- Chaque déploiement coûte 15 crédits sur 300/mois : regrouper les modifications en un seul push.

## Règles de contenu (importantes)
- Ne jamais inventer : pas de faux avis, de faux chiffres (nombre d'interventions, délais garantis, prix), de fausses certifications, de faux partenariats. Infos sûres : Certibiocide à jour, devis gratuit par téléphone, devis sur place 70 € TTC déduits de la facture si le devis est accepté (`site.devis`), note Google 4,7/5 (31 avis, à mettre à jour dans site.json), téléphone 06 66 55 10 44, e-mail contact@hygi3d.fr.
- Faits techniques ou juridiques : uniquement ce qui est vérifiable ; en cas de doute, rester général ou renvoyer vers une source officielle (stop-punaises.gouv.fr, ADIL, service-public.fr).
- Pas de pages « doorway » : une nouvelle page ville doit apporter du contenu propre (communes voisines réelles, intercommunalité, FAQ locale), jamais un simple copier-coller.
- Chaque article : 500 à 900 mots, utile, structuré en ## sous-titres, avec 2 à 4 liens internes (page service, pages villes) et un appel à l'action.
- Ton : clair, rassurant, concret, sans jargon ni superlatifs creux.

## Ajouter une ville
Utiliser les données officielles (codes postaux, intercommunalité, communes voisines) : `npm i --no-save @etalab/decoupage-administratif`, puis ajouter l'entrée au même format dans `cities.json`. Priorité : Yvelines (78), puis Lyon et sa métropole.
