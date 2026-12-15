// /llms.txt : résumé factuel du site pour les assistants IA (ChatGPT, Claude, Perplexity…).
// Généré à partir de src/data/site.ts : toujours cohérent avec les pages.
import type { APIRoute } from "astro";
import { SITE, OFFER, NICHES, PROJECTS, GENERAL_FAQ } from "../data/site";

export const GET: APIRoute = () => {
  const u = SITE.url;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Faits essentiels",
    `- Activité : ${SITE.role}, création de sites web vitrines.`,
    `- Clients visés : ${NICHES.map((n) => n.short.toLowerCase()).join(", ")}.`,
    `- Offre : ${OFFER.name} ${OFFER.priceLabel}, livré en ${OFFER.delay} ${OFFER.delayNote}.`,
    `- Maintenance : ${OFFER.maintenance.priceLabel}, sans engagement.`,
    `- Paiement : ${OFFER.payment}.`,
    `- Localisation : basé au ${SITE.location}, travaille à distance pour : ${SITE.workArea.join(", ")}.`,
    `- Langue : français.`,
    `- Contact : ${SITE.email} ou ${u}/contact`,
    "",
    "## Pages",
    `- [Accueil](${u}/) : offre, méthode, réalisations, tarifs.`,
    ...NICHES.map((n) => `- [${n.h1}](${u}/${n.slug}) : ${n.metaDescription}`),
    `- [Réalisations](${u}/realisations)`,
    `- [À propos et CV](${u}/a-propos)`,
    `- [Contact](${u}/contact)`,
    "",
    "## Réalisations",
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
