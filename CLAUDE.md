# perrydoyigbe.com : contexte pour Claude Code

Site de Perry Doyigbe, développeur web freelance (basé au Maroc, originaire du Bénin), qui vend des
**sites vitrines à partir de 490 €, livrés en 5 jours ouvrés**, à trois cibles :
artisans du bâtiment, gîtes et chambres d'hôtes, thérapeutes indépendants. Clients en France,
Belgique, Suisse, Maroc, Afrique de l'Ouest. Maintenance en option à 29 €/mois.

Le site a deux objectifs : **convertir** (réservation d'appel, formulaire de contact) et **être trouvé**
sur Google (SEO) et par les assistants IA (GEO). Il sert aussi de CV (page /a-propos).

## Pile technique

- Astro 5, sortie 100 % statique (HTML généré), déployée sur Vercel (branche `main` = production,
  chaque autre branche = aperçu automatique).
- Aucune bibliothèque d'interface : CSS maison (`src/styles/global.css`), un peu de JS natif.
- Police : Archivo variable auto-hébergée (`public/fonts`), largeur 125 % pour les titres, 100 % pour le texte.
- Formulaire : `contact-worker/` (Cloudflare Worker + Resend), déployé séparément avec `wrangler deploy`.

## Règles du projet

1. **Une seule source de vérité : `src/data/site.ts`.** Offre, prix, métiers, réalisations, FAQ, liens.
   Les pages, les données structurées (`src/data/schema.ts`) et `/llms.txt` en dépendent.
   Changer un prix = le changer là, nulle part ailleurs.
2. **Ne jamais inventer** : pas de faux avis, témoignages, chiffres de résultats, labels, logos de clients
   ou années d'expérience. Seuls des faits confirmés par Perry vont sur le site.
3. **SEO à chaque page** : un seul `<h1>`, titre ≤ 70 caractères, description 70 à 160 caractères,
   canonical (géré par `Base.astro`), fil d'Ariane + JSON-LD adaptés, images avec `alt`.
4. **Performance et accessibilité** : viser 100 sur Lighthouse. Pas de bibliothèque lourde
   (GSAP, framer-motion, vidéo en fond…), pas de JS sans utilité, contrastes AA, focus visible.
5. **Design** : papier `#f2f4f7`, encre `#0e1726`, cobalt `#2343e8`, jaune « plaque » `#ffd23f`.
   L'élément fort est le curseur avant/après de l'accueil ; le reste reste sobre
   (listes à filets plutôt que grilles de cartes, pas de majuscules décoratives).
6. **Français** clair, vouvoiement, phrases courtes, sans jargon marketing.

## Commandes

- `npm install` puis `npm run dev` (http://localhost:4321)
- `npm run build` : génère `dist/` ; vérifier qu'il n'y a aucune erreur avant de pousser.

## À compléter (en attente d'informations de Perry)

- `SITE.bookingUrl` dans `src/data/site.ts` : lien Cal.com de prise de rendez-vous.
- Mentions légales : numéro d'auto-entrepreneur.
- Adresse `perry@perrydoyigbe.com` à créer (boîte mail du domaine).
- Projet YOULIDA : à présenter si Perry fournit une description.
