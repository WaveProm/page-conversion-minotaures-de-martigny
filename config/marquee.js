export const MARQUEE_LOGOS = [
  {
    src: "/marquee/jeunessesport.svg",
    alt: "Jeunesse et Sport",
    type: "institution",
  },
  {
    src: "/marquee/martigny-ville.svg",
    alt: "Ville de Martigny, Valais",
    type: "soutien",
    url: "https://www.martigny.ch",
  },
  {
    src: "/marquee/swiss-olympic-member-colour.svg",
    alt: "Swiss Olympic",
    type: "institution",
  },
  {
    src: "/marquee/sbsf.svg",
    alt: "Swiss Baseball and Softball Federation",
    type: "institution",
  },
  { src: "/marquee/wbsc.svg", alt: "WBSC", type: "institution" },
  {
    src: "/marquee/biar.svg",
    alt: "Biar",
    type: "soutien",
    url: "https://www.biar.com",
  },
  {
    src: "/marquee/nzoneequipment.png",
    alt: "N-Zone Equipment",
    type: "soutien",
    // Seul site sans version securisee : il bascule de lui-meme en http.
    url: "http://www.n-zone-equipment.com",
  },
  {
    src: "/marquee/boucherieriesco.svg",
    alt: "Boucherie Riesco",
    type: "soutien",
    url: "https://boucherie-riesco.ch",
  },
  {
    src: "/marquee/maretfilssa.webp",
    alt: "Maret Fils SA",
    type: "soutien",
    url: "https://www.maret-michel.ch",
  },
  {
    src: "/marquee/sunsetbar.png",
    alt: "Sunset Bar",
    type: "soutien",
    url: "https://www.sunsetbar.info",
  },
  {
    src: "/marquee/lawrencedesign.png",
    alt: "Lawrence Design",
    type: "soutien",
    url: "https://www.lawrencedesign.ch",
  },
];

// Sous-ensemble derive de la source unique : aucune donnee dupliquee.
export const MARQUEE_SOUTIENS = MARQUEE_LOGOS.filter(
  (logo) => logo.type === "soutien",
);
