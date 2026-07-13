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
  { src: "/marquee/biar.svg", alt: "Biar", type: "soutien" },
  {
    src: "/marquee/nzoneequipment.png",
    alt: "N-Zone Equipment",
    type: "soutien",
  },
  {
    src: "/marquee/boucherieriesco.svg",
    alt: "Boucherie Riesco",
    type: "soutien",
  },
  { src: "/marquee/maretfilssa.webp", alt: "Maret Fils SA", type: "soutien" },
  { src: "/marquee/sunsetbar.png", alt: "Sunset Bar", type: "soutien" },
];

// Sous-ensemble derive de la source unique : aucune donnee dupliquee.
export const MARQUEE_SOUTIENS = MARQUEE_LOGOS.filter(
  (logo) => logo.type === "soutien",
);
