// Page unique indexable. /confirmation est en noindex → hors sitemap.
// Domaine Vercel actuel — à basculer au domaine définitif à sa connexion.
export default function sitemap() {
  return [
    {
      url: "https://minotaures-de-martigny.vercel.app",
      lastModified: new Date("2026-07-13"),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        "https://minotaures-de-martigny.vercel.app/minotaures-opengraph.jpg",
      ],
    },
  ];
}
