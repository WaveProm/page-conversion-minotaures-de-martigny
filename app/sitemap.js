// Page unique indexable. /confirmation est en noindex → hors sitemap.
export default function sitemap() {
  return [
    {
      url: "https://www.minotaures.ch",
      lastModified: new Date("2026-07-13"),
      changeFrequency: "monthly",
      priority: 1,
      images: ["https://www.minotaures.ch/minotaures-opengraph.jpg"],
    },
  ];
}
