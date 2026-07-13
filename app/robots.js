// Tout ouvert : visibilité maximale (moteurs + citations IA). Aucun robot bloqué.
// Domaine PROVISOIRE (minotaures.ch) — à confirmer au feu vert client.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://minotaures.ch/sitemap.xml",
  };
}
