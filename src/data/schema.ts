// Données structurées (schema.org) : aident Google et les assistants IA à comprendre
// qui tu es, ce que tu proposes, à quel prix et pour qui.
import { SITE, OFFER, NICHES } from "./site";

const PERSON_ID = `${SITE.url}/#perry`;
const SERVICE_ID = `${SITE.url}/#service`;

export function person() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    jobTitle: SITE.role,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}${SITE.photo}`,
    email: `mailto:${SITE.email}`,
    knowsLanguage: SITE.languages,
    knowsAbout: ["Création de sites web", "Développement web", "Boutiques en ligne", "Applications web", "SaaS", "Référencement naturel (SEO)", "React", "Astro", "WordPress", "Laravel"],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Faculté des Sciences Ibn Tofail, Kénitra" },
      { "@type": "EducationalOrganization", name: "Institut Spécialisé de Technologies Appliquées, Settat" },
    ],
    sameAs: SITE.social.map((s) => s.url),
  };
}

export function service() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: `${SITE.name}, création de sites web`,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/og.png`,
    email: SITE.email,
    founder: { "@id": PERSON_ID },
    areaServed: SITE.workArea.map((name) => ({ "@type": "Place", name })),
    priceRange: "€€",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Création de sites web",
      itemListElement: [
        ...NICHES.map((n) => ({
          "@type": "Offer",
          name: n.h1,
          url: `${SITE.url}/${n.slug}`,
          priceSpecification: { "@type": "PriceSpecification", minPrice: OFFER.price, priceCurrency: "EUR" },
        })),
        {
          "@type": "Offer",
          name: "Maintenance de site web",
          priceSpecification: [
            { "@type": "UnitPriceSpecification", price: OFFER.maintenance.price, priceCurrency: "EUR", unitText: "MONTH" },
            { "@type": "UnitPriceSpecification", price: OFFER.maintenance.yearPrice, priceCurrency: "EUR", unitText: "ANN" },
          ],
        },
        { "@type": "Offer", name: "Boutique en ligne sur mesure", description: "Sur devis" },
        { "@type": "Offer", name: "Application web ou SaaS sur mesure", description: "Sur devis" },
      ],
    },
  };
}

export function website() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "fr", publisher: { "@id": PERSON_ID } };
}

export function faq(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
  };
}

export function serviceFor(n: (typeof NICHES)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: n.h1,
    description: n.metaDescription,
    serviceType: "Création de site internet",
    provider: { "@id": SERVICE_ID },
    areaServed: SITE.workArea.map((name) => ({ "@type": "Place", name })),
    audience: { "@type": "BusinessAudience", name: n.short },
    offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: OFFER.price, priceCurrency: "EUR" } },
    url: `${SITE.url}/${n.slug}`,
  };
}
