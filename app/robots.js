// Tout ouvert : visibilité maximale (moteurs + citations IA). Aucun robot bloqué.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.minotaures.ch/sitemap.xml",
  };
}
