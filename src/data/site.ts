// Source unique des informations du site : pages, données structurées (JSON-LD) et llms.txt
// lisent toutes ce fichier. Modifier ici = modifier partout, de façon cohérente.

export const SITE = {
  url: "https://perrydoyigbe.com",
  name: "Perry Doyigbe",
  role: "Développeur web freelance",
  tagline: "Sites web, boutiques en ligne et applications web sur mesure",
  description:
    "Perry Doyigbe, développeur web freelance. Je conçois et développe des sites web, des boutiques en ligne et des applications web sur mesure, rapides et bien référencés. Spécialisé dans les sites pour artisans, gîtes et thérapeutes.",
  email: "perry@perrydoyigbe.com",
  // Lien de prise de rendez-vous (Cal.com). Vide = le bouton ouvre la page contact.
  bookingUrl: "",
  location: "Maroc",
  workArea: ["France", "Belgique", "Suisse", "Maroc", "Bénin", "Afrique de l'Ouest"],
  languages: ["Français"],
  photo: "/perry-doyigbe.jpg",
  cv: "/CV_Perry_DOYIGBE.pdf",
  contactWorker: "https://contact-worker.perrydoyigbe.workers.dev",
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/perry-doyigbe-0a121729b" },
    { label: "GitHub", url: "https://github.com/Perry2002" },
    { label: "Instagram", url: "https://www.instagram.com/perry_dgb" },
    { label: "Facebook", url: "https://www.facebook.com/share/1F2iPABaXn/" },
  ],
};

export const OFFER = {
  name: "Site vitrine professionnel",
  price: 749,
  priceLabel: "à partir de 749 €",
  delay: "5 jours ouvrés",
  delayNote: "après réception de vos textes et photos",
  includes: [
    "Jusqu'à 5 pages, pensées pour votre métier",
    "Adapté aux téléphones, rapide à charger",
    "Formulaire de contact ou de devis",
    "Référencement de base : titres, descriptions, données structurées",
    "Aide pour votre fiche d'établissement Google",
    "Mise en ligne sur votre nom de domaine",
  ],
  payment: "50 % à la commande, 50 % à la livraison",
  maintenance: {
    name: "Maintenance",
    price: 49,
    priceLabel: "49 € par mois",
    yearPrice: 490,
    yearLabel: "ou 490 € par an, soit deux mois offerts",
    includes: [
      "Hébergement et certificat de sécurité",
      "Sauvegardes et mises à jour",
      "Petites modifications de contenu chaque mois",
      "Réponse sous 48 h ouvrées",
    ],
  },
};

// Ce que je construis. La page d'accueil et llms.txt lisent cette liste.
export const SERVICES = [
  {
    title: "Sites vitrines",
    text: "Un site clair et rapide qui présente votre activité et transforme les visites en appels et en demandes de devis.",
    price: `dès ${OFFER.price} €`,
    points: ["Jusqu'à 5 pages", "Formulaire de contact ou de devis", "Livré en 5 jours ouvrés"],
  },
  {
    title: "Boutiques en ligne",
    text: "Catalogue, panier, paiement et gestion des commandes, avec WooCommerce ou une boutique développée sur mesure.",
    price: "sur devis",
    points: ["Fiches produits et recherche", "Paiement en ligne", "Gestion des commandes"],
  },
  {
    title: "Applications web et SaaS",
    text: "Espaces clients, tableaux de bord, outils internes ou plateformes complètes, de la base de données à l'interface.",
    price: "sur devis",
    points: ["Comptes et rôles utilisateurs", "Base de données et API", "Tableaux de bord"],
  },
];

export const STEPS = [
  { title: "Un appel de 15 minutes", text: "Vous me parlez de votre activité, de vos clients et de ce que vous attendez du site. Sans engagement." },
  { title: "Une maquette et un devis", text: "Je vous montre à quoi ressemblera votre site et vous recevez un prix clair, fixé avant de commencer." },
  { title: "La construction", text: "Après l'acompte et vos contenus, je construis le site en 5 jours ouvrés. Vous suivez l'avancement." },
  { title: "La mise en ligne", text: "Vous validez, je publie sur votre nom de domaine et je vous montre comment tout fonctionne." },
];

export type Niche = {
  slug: string;
  short: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  pitch: string;
  problems: string[];
  features: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  examples: string;
};

export const NICHES: Niche[] = [
  {
    slug: "creation-site-artisan",
    short: "Artisans du bâtiment",
    title: "Artisans",
    h1: "Création de site internet pour artisans du bâtiment",
    metaTitle: "Création de site internet pour artisan du bâtiment | Perry Doyigbe",
    metaDescription:
      `Site internet pour plombier, électricien, couvreur ou menuisier : appel en un clic, demande de devis, zone d'intervention. En 5 jours, dès ${OFFER.price} €.`,
    pitch: "Quand un client a une fuite ou une panne, il cherche sur son téléphone et appelle le premier artisan qui inspire confiance. Votre site doit être celui-là.",
    examples: "plombiers, électriciens, couvreurs, chauffagistes, menuisiers, peintres, maçons, serruriers",
    problems: [
      "Vous n'avez qu'une fiche Google ou une page Facebook",
      "Votre site date, s'affiche mal sur téléphone ou n'apparaît pas dans les recherches",
      "Les demandes de devis arrivent par tous les canaux, sans les infos utiles",
    ],
    features: [
      { title: "Le téléphone toujours visible", text: "Un bouton d'appel en haut de page et en bas de l'écran sur mobile." },
      { title: "Demande de devis guidée", text: "Le client décrit son besoin, sa commune et peut joindre une photo." },
      { title: "Votre zone d'intervention", text: "Les communes que vous couvrez, pour être trouvé sur les recherches locales." },
      { title: "Vos services, clairement", text: "Dépannage, installation, rénovation : chaque prestation expliquée simplement." },
    ],
    faq: [
      { q: "Combien coûte un site internet pour un artisan ?", a: `Mon offre de site vitrine commence à ${OFFER.price} €, pour un site complet de 5 pages maximum, livré en 5 jours ouvrés. La maintenance est en option à ${OFFER.maintenance.price} € par mois.` },
      { q: "Est-ce que mon site apparaîtra sur Google ?", a: "Le site est construit pour être bien compris par Google : pages rapides, titres et descriptions travaillés, zone d'intervention et données structurées. Je vous aide aussi à soigner votre fiche d'établissement Google, souvent la première chose que voient vos clients." },
      { q: "Je n'ai pas le temps d'écrire les textes, c'est un problème ?", a: "Non. Un appel de 15 minutes me suffit pour comprendre votre activité. Je rédige les textes et vous les relisez." },
    ],
  },
  {
    slug: "creation-site-gite",
    short: "Gîtes et chambres d'hôtes",
    title: "Gîtes",
    h1: "Création de site internet pour gîtes et chambres d'hôtes",
    metaTitle: "Création de site internet pour gîte et chambre d'hôtes | Perry Doyigbe",
    metaDescription:
      `Un site pour votre gîte ou vos chambres d'hôtes : photos mises en valeur, disponibilités, demandes de réservation directe. Livré en 5 jours, à partir de ${OFFER.price} €.`,
    pitch: "Les plateformes de réservation vous apportent des voyageurs, mais prennent une commission sur chaque séjour. Un site à vous permet de recevoir des réservations directes et de fidéliser vos hôtes.",
    examples: "gîtes, chambres d'hôtes, locations saisonnières, petits hébergements",
    problems: [
      "Toutes vos réservations passent par des plateformes qui prennent une commission",
      "Vos anciens hôtes ne savent pas comment réserver directement chez vous",
      "Votre hébergement n'a pas de vitrine qui vous ressemble",
    ],
    features: [
      { title: "Vos photos en grand", text: "Une galerie rapide qui donne envie dès le premier écran." },
      { title: "Demande de réservation directe", text: "Dates, nombre de personnes, message : la demande arrive chez vous." },
      { title: "Les infos pratiques", text: "Accès, équipements, règles de la maison, activités autour." },
      { title: "Plusieurs langues si besoin", text: "Une version anglaise pour les voyageurs étrangers, en option." },
    ],
    faq: [
      { q: "Un site peut-il remplacer les plateformes de réservation ?", a: "Pas forcément, et ce n'est pas le but. Les plateformes restent utiles pour être découvert. Votre site sert à recevoir des réservations directes, sans commission, notamment de vos anciens hôtes et des personnes qui vous recommandent." },
      { q: "Peut-on afficher mes disponibilités ?", a: "Oui. Selon votre organisation, on peut afficher un calendrier de disponibilités ou simplement recevoir des demandes de réservation que vous confirmez." },
      { q: "Combien coûte un site pour un gîte ?", a: `À partir de ${OFFER.price} € pour un site vitrine de 5 pages maximum, livré en 5 jours ouvrés. Les options (langues, calendrier) sont chiffrées dans le devis.` },
    ],
  },
  {
    slug: "creation-site-therapeute",
    short: "Thérapeutes indépendants",
    title: "Thérapeutes",
    h1: "Création de site internet pour thérapeutes indépendants",
    metaTitle: "Création de site internet pour thérapeute | Perry Doyigbe",
    metaDescription:
      `Site pour ostéopathe, naturopathe, sophrologue ou coach : votre pratique, vos tarifs, la prise de rendez-vous. Livré en 5 jours, dès ${OFFER.price} €.`,
    pitch: "Avant de prendre rendez-vous, un patient veut comprendre votre approche et se sentir en confiance. Votre site fait ce travail pour vous, à toute heure.",
    examples: "ostéopathes, naturopathes, sophrologues, réflexologues, coachs, praticiens en bien-être",
    problems: [
      "Vos patients vous trouvent sur un annuaire, entre dizaines d'autres praticiens",
      "Vous expliquez votre pratique à chaque appel",
      "La prise de rendez-vous se fait par téléphone, entre deux séances",
    ],
    features: [
      { title: "Votre approche expliquée", text: "Vos pratiques, votre parcours et le déroulé d'une séance, en mots simples." },
      { title: "Prise de rendez-vous en ligne", text: "Un lien vers votre outil de rendez-vous, ou un formulaire de demande." },
      { title: "Tarifs et informations pratiques", text: "Prix des séances, adresse, accès, ce qu'il faut prévoir." },
      { title: "Un ton qui vous ressemble", text: "Une présentation sobre et rassurante, sans promesse excessive." },
    ],
    faq: [
      { q: "Mon site peut-il se connecter à mon agenda en ligne ?", a: "Oui. Si vous utilisez déjà un outil de prise de rendez-vous, j'y relie le site. Sinon, je mets en place un formulaire de demande simple." },
      { q: "Que peut-on écrire sur un site de thérapeute ?", a: "On présente votre pratique, votre formation et le déroulé des séances, de façon factuelle. Je veille à éviter les promesses de résultats, qui posent problème pour les pratiques de bien-être." },
      { q: "Combien coûte un site pour un thérapeute ?", a: `À partir de ${OFFER.price} € pour un site vitrine de 5 pages maximum, livré en 5 jours ouvrés.` },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  place?: string;
  url?: string;
  image: string;
  summary: string;
  context: string;
  work: string[];
  stack: string[];
  role: string;
  category: string;
  tint: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "comptoir-darna",
    category: "Site web",
    tint: "#f4d9c6",
    name: "Comptoir Darna",
    kind: "Restaurant et spectacle",
    place: "Marrakech",
    url: "https://comptoir-darna.vercel.app/",
    image: "https://res.cloudinary.com/djvqjz65z/image/upload/f_auto,q_auto,w_1400/v1784979474/Comptoir_Darna_Restaurant_Spectacle_Marrakech_2026-07-25T11-31-26_ovqjbv.png",
    summary: "Le site d'un restaurant-spectacle de Marrakech : ambiance, menus et réservation.",
    context: "Un lieu connu pour ses soirées, qui avait besoin d'une vitrine à la hauteur de son ambiance et d'un accès simple aux informations de réservation.",
    work: ["Design sur mesure fidèle à l'ambiance du lieu", "Pages menus et soirées", "Version mobile soignée"],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    role: "Conception et développement",
  },
  {
    slug: "orchid-island",
    category: "Plateforme web",
    tint: "#d8e6dc",
    name: "Orchid Island",
    kind: "Agence immobilière",
    place: "Marrakech",
    url: "https://www.orchidisland.immo/",
    image: "https://res.cloudinary.com/djvqjz65z/image/upload/q_auto,f_auto,w_1400/v1780217368/Capture_d_%C3%A9cran_2026-05-31_094829_alz4t4.png",
    summary: "Refonte complète de la plateforme d'une agence immobilière : annonces, recherche et gestion.",
    context: "Une agence PropTech qui voulait une plateforme moderne pour présenter ses biens et gérer ses annonces.",
    work: ["Refonte complète, du design à la base de données", "Catalogue de biens et recherche", "Espace de gestion des annonces"],
    stack: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    role: "Développement complet, en autonomie",
  },
  {
    slug: "paracado",
    category: "Boutique en ligne",
    tint: "#f3d6e0",
    name: "ParaCado",
    kind: "Boutique en ligne",
    url: "https://paracado.com/",
    image: "https://res.cloudinary.com/djvqjz65z/image/upload/q_auto,f_auto,w_1400/v1780094110/Capture_d_%C3%A9cran_2026-05-29_141207_o82bzw.png",
    summary: "Une parapharmacie en ligne : catalogue, panier et commandes.",
    context: "Un projet de commerce en ligne qui demandait un catalogue clair, un parcours d'achat simple et une gestion des commandes.",
    work: ["Catalogue produits et fiches détaillées", "Panier et commande", "Back-office de gestion"],
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    role: "Conception et développement",
  },
  {
    slug: "planet-technologies",
    category: "Site et boutique",
    tint: "#d6dff5",
    name: "Planet Technologies",
    kind: "Site vitrine et boutique",
    url: "https://planet-technologies-v1yb.vercel.app/",
    image: "https://res.cloudinary.com/djvqjz65z/image/upload/q_auto,f_auto,w_1400/v1780094110/Capture_d_%C3%A9cran_2026-05-29_193009_xqdtoo.png",
    summary: "Site vitrine avec boutique en ligne et tableau de bord de gestion.",
    context: "Une entreprise de matériel informatique qui voulait présenter son activité et vendre en ligne depuis le même site.",
    work: ["Site vitrine", "Boutique en ligne", "Tableau de bord de gestion"],
    stack: ["React", "Supabase", "Tailwind CSS"],
    role: "Développement complet, en autonomie",
  },
  {
    slug: "sihati-fi-dar",
    category: "Application web",
    tint: "#d9eef0",
    name: "Sihati Fi Dar",
    kind: "Application de téléconsultation",
    image: "https://res.cloudinary.com/djvqjz65z/image/upload/q_auto/f_auto,w_1400/v1780094109/Capture_d_%C3%A9cran_2026-05-29_141010_gy8940.png",
    summary: "Application web de consultation médicale, à domicile ou à distance.",
    context: "Un projet mené en équipe, en méthode Agile, pour réserver une consultation médicale à domicile ou en vidéo.",
    work: ["Réservation de consultations", "Espaces patient et médecin", "Coordination de l'équipe (chef d'équipe)"],
    stack: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    role: "Chef d'équipe, back-end et front-end",
  },
];

export const EDUCATION = [
  { title: "Licence professionnelle en génie informatique et intelligence artificielle", school: "Faculté des Sciences Ibn Tofail, Kénitra", period: "2025 – 2026" },
  { title: "Diplôme de technicien spécialisé en développement web full stack", school: "Institut Spécialisé de Technologies Appliquées, Settat", period: "2023 – 2025" },
  { title: "Diplôme de technicien en installation et maintenance informatique", school: "Lycée Technique et Professionnel de Porto-Novo, Bénin", period: "2019 – 2022" },
];

export const SKILLS = [
  { title: "Sites et applications", items: ["React", "TypeScript", "Astro", "Next.js", "Tailwind CSS", "WordPress"] },
  { title: "Back-end et données", items: ["Node.js / Express", "Laravel / PHP", "Supabase", "MongoDB", "MySQL"] },
  { title: "Méthode et outils", items: ["Git / GitHub", "Figma", "Agile / Scrum", "Référencement (SEO)", "Python"] },
];

export const GENERAL_FAQ = [
  { q: "Où êtes-vous basé ?", a: "Je suis basé au Maroc et je travaille entièrement à distance, avec des clients en France, en Belgique, en Suisse, au Maroc et en Afrique de l'Ouest. Tout se fait par téléphone, visio et email." },
  { q: "Quels types de projets réalisez-vous ?", a: "Des sites vitrines, des boutiques en ligne et des applications web sur mesure : espaces clients, tableaux de bord, outils internes ou plateformes SaaS. Je suis spécialisé dans les sites pour artisans du bâtiment, gîtes et chambres d'hôtes, et thérapeutes indépendants." },
  { q: "Combien de temps faut-il pour avoir mon site ?", a: "Pour un site vitrine, 5 jours ouvrés après réception de vos textes et photos. Pour une boutique ou une application, le délai est fixé dans le devis, selon les fonctionnalités." },
  { q: "Développez-vous des applications mobiles ?", a: "Pas pour le moment. Je développe des applications web, qui s'utilisent depuis le navigateur d'un téléphone, d'une tablette ou d'un ordinateur." },
  { q: "Combien coûte un site ?", a: `Un site vitrine commence à ${OFFER.price} €. Les boutiques et les applications sont chiffrées sur devis. Le prix exact est fixé dans le devis, avant de commencer. Paiement : 50 % à la commande, 50 % à la livraison.` },
  { q: "Est-ce que je pourrai modifier mon site ?", a: `Oui. Avec la maintenance à ${OFFER.maintenance.price} € par mois (ou ${OFFER.maintenance.yearPrice} € par an), je fais vos petites modifications. Si vous préférez modifier vous-même, je peux construire le site sous WordPress.` },
  { q: "Le site m'appartient-il ?", a: "Oui. Le nom de domaine est à votre nom et le contenu vous appartient. Si vous arrêtez la maintenance, je vous remets tous les fichiers." },
];
