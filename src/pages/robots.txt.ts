import type { APIRoute } from "astro";
import { SITE } from "../data/site";

// Moteurs de recherche ET assistants IA autorisés : l'objectif est d'être trouvé partout.
export const GET: APIRoute = () =>
  new Response(
    ["User-agent: *", "Allow: /", "", `Sitemap: ${SITE.url}/sitemap-index.xml`, ""].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
