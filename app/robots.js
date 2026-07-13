// Tout ouvert : visibilité maximale (moteurs + citations IA). Aucun robot bloqué.
// Domaine Vercel actuel — à basculer au domaine définitif à sa connexion.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://minotaures-de-martigny.vercel.app/sitemap.xml",
  };
}
