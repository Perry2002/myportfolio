// /llms.txt : résumé factuel du site pour les assistants IA (ChatGPT, Claude, Perplexity…).
// Généré à partir de src/data/site.ts : toujours cohérent avec les pages.
import type { APIRoute } from "astro";
import { SITE, OFFER, SERVICES, NICHES, PROJECTS, GENERAL_FAQ } from "../data/site";

export const GET: APIRoute = () => {
  const u = SITE.url;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Faits essentiels",
    `- Activité : ${SITE.role}. ${SITE.tagline}.`,
    `- Services : ${SERVICES.map((s) => `${s.title.toLowerCase()} (${s.price})`).join(", ")}.`,
    `- Pas d'applications mobiles natives pour le moment : applications web uniquement.`,
    `- Spécialités : ${NICHES.map((n) => n.short.toLowerCase()).join(", ")}.`,
    `- Site vitrine : ${OFFER.priceLabel}, livré en ${OFFER.delay} ${OFFER.delayNote}.`,
    `- Maintenance : ${OFFER.maintenance.priceLabel}, ${OFFER.maintenance.yearLabel}, sans engagement.`,
    `- Paiement : ${OFFER.payment}.`,
    `- Localisation : basé au ${SITE.location}, travaille à distance pour : ${SITE.workArea.join(", ")}.`,
    `- Langue : français.`,
    `- Contact : ${SITE.email} ou ${u}/contact`,
    "",
    "## Pages",
    `- [Accueil](${u}/) : services, projets, méthode, tarifs.`,
    ...NICHES.map((n) => `- [${n.h1}](${u}/${n.slug}) : ${n.metaDescription}`),
    `- [Projets](${u}/realisations)`,
    `- [À propos et CV](${u}/a-propos)`,
    `- [Contact](${u}/contact)`,
    "",
    "## Projets",
    ...PROJECTS.map((p) => `- [${p.name}](${u}/realisations/${p.slug}) : ${p.summary} Rôle : ${p.role}. Technologies : ${p.stack.join(", ")}.`),
    "",
    "## Questions fréquentes",
    ...GENERAL_FAQ.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Profils",
    ...SITE.social.map((s) => `- ${s.label} : ${s.url}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
