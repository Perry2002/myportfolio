# perrydoyigbe.com : contexte pour Claude Code

Site de Perry Doyigbe, développeur web freelance (basé au Maroc, originaire du Bénin). Positionnement :
**sites web, boutiques en ligne et applications web sur mesure** (pas d'applications mobiles pour l'instant),
avec une spécialisation artisans du bâtiment, gîtes et chambres d'hôtes, thérapeutes indépendants.
Prix : **site vitrine à partir de 749 €** (5 jours ouvrés), boutiques et applications sur devis,
maintenance **49 €/mois ou 490 €/an**. Clients en France, Belgique, Suisse, Maroc, Afrique de l'Ouest.

Le site a deux objectifs : **convertir** (réservation d'appel, formulaire de contact) et **être trouvé**
sur Google (SEO) et par les assistants IA (GEO). Il sert aussi de CV (page /a-propos).

## Pile technique

- Astro 5, sortie 100 % statique (HTML généré), déployée sur Vercel (branche `main` = production,
  chaque autre branche = aperçu automatique).
- Aucune bibliothèque d'interface : CSS maison (`src/styles/global.css`), un peu de JS natif.
- Police : Plus Jakarta Sans variable auto-hébergée (`public/fonts`).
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
5. **Design** : fond chaud `#f7f5f1`, surfaces blanches, encre `#15171c`, bleu `#3a2ff5` (seule couleur d'accent).
   Menu flottant en pilule, grandes cartes arrondies, projets montrés dans une fenêtre de navigateur sur la teinte
   du projet (`tint` dans `site.ts`). Mouvement selon les règles d'Emil Kowalski : courbes `--ease-out`,
   moins de 300 ms, `scale(0.97)` au clic, survols limités à la souris, une seule entrée orchestrée sur l'accueil.
6. **Français** clair, vouvoiement, phrases courtes, sans jargon marketing.

## Commandes

- `npm install` puis `npm run dev` (http://localhost:4321)
- `npm run build` : génère `dist/` ; vérifier qu'il n'y a aucune erreur avant de pousser.

## À compléter (en attente d'informations de Perry)

- `SITE.bookingUrl` dans `src/data/site.ts` : lien Cal.com de prise de rendez-vous.
- Mentions légales : numéro d'auto-entrepreneur.
- Adresse `contact@perrydoyigbe.com` : boîte mail LWS (Mail Standard), DNS chez LWS.
- Projet YOULIDA : à présenter si Perry fournit une description.
