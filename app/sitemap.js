export default function sitemap() {
  return [
    {
      url: "https://www.minotaures.ch",
      lastModified: new Date("2026-07-13"),
      changeFrequency: "monthly",
      priority: 1,
      images: ["https://www.minotaures.ch/minotaures-opengraph.jpg"],
    },
    {
      url: "https://www.minotaures.ch/llms.txt",
      lastModified: new Date("2026-09-09"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
