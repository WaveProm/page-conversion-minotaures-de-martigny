import { MARQUEE_SOUTIENS } from "@/config/marquee";

// Ordre d'affichage voulu, rangee par rangee en desktop (3 colonnes) :
//   martigny | nzone  | boucherie
//   biar     | sunset | maret
// Decision de presentation locale : la config reste la source des donnees.
// Un nouveau sponsor dans la config doit aussi etre ajoute ici pour apparaitre.
const GRID_ORDER = [
  "/marquee/martigny-ville.svg",
  "/marquee/nzoneequipment.png",
  "/marquee/boucherieriesco.svg",
  "/marquee/biar.svg",
  "/marquee/sunsetbar.png",
  "/marquee/maretfilssa.webp",
];
const SPONSORS = GRID_ORDER.flatMap((src) =>
  MARQUEE_SOUTIENS.filter((logo) => logo.src === src),
);

export const SectionSponsoring = () => {
  return (
    <section className="flex dark min-h-screen items-center">
      <div className="mx-auto w-full max-w-content px-page py-2xl">
        <div className="grid grid-cols-3 gap-x-gutter-wide">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none col-span-full lg:col-span-1">
            Ils font vivre le club
          </h2>

          <p className="col-span-full lg:col-span-2 lg:col-start-2 text-[28px] text-ink-1  mt-s lg:mt-0 leading-normal tracking-tight">
            Derrière chaque maillot et chaque entraînement offert, ce sont eux.
            La Ville de Martigny, qui met ses terrains à disposition. Les
            entreprises et les commerces locaux, qui financent l'équipement et
            accompagnent le club. Grâce à eux, le baseball est accessible à tous
            en Valais.
            <br />
            <br />
            Chacune de nos victoires est aussi la leur.
          </p>
        </div>
        {/* Grille statique : 1 colonne mobile, 3x2 desktop. MEME maille que
            l'en-tete (grid-cols-3 + gutter-wide) : colonne 1 a la marge gauche
            comme le titre, colonne 2 alignee sur le copy, colonne 3 suit. Logos
            alignes a gauche de leur cellule, bornes en hauteur ET en largeur
            (formats heterogenes), centres verticalement dans leur rangee. */}
        <div className="my-34 grid w-full grid-cols-1 gap-gutter lg:grid-cols-3 lg:gap-x-gutter-wide">
          {SPONSORS.map((logo) => (
            <div
              key={logo.src}
              className="flex h-28 items-center justify-start lg:h-36"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-14 w-auto max-w-[75%] object-contain lg:max-h-20"
              />
            </div>
          ))}
        </div>
        <h3 className="col-span-full text-h3 lg:col-span-1 tracking-tight leading-none">
          Merci de leur soutien.
        </h3>
      </div>
    </section>
  );
};
