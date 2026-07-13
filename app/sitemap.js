// Page unique indexable. /confirmation est en noindex → hors sitemap.
// Domaine PROVISOIRE (minotaures.ch) — à confirmer au feu vert client.
export default function sitemap() {
  return [
    {
      url: "https://minotaures.ch",
      lastModified: new Date("2026-07-13"),
      changeFrequency: "monthly",
      priority: 1,
      images: ["https://minotaures.ch/minotaures-opengraph.jpg"],
    },
  ];
}
