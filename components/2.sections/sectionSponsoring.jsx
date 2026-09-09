import { MARQUEE_SOUTIENS } from "@/config/marquee";

const GRID_ORDER = [
  "/marquee/martigny-ville.svg",
  "/marquee/nzoneequipment.png",
  "/marquee/boucherieriesco.svg",
  "/marquee/biar.svg",
  "/marquee/sunsetbar.png",
  "/marquee/maretfilssa.webp",
  "/marquee/lawrencedesign.png",
];
const SPONSORS = GRID_ORDER.flatMap((src) =>
  MARQUEE_SOUTIENS.filter((logo) => logo.src === src),
);

export const SectionSponsoring = () => {
  return (
    <section id="soutiens" className="flex dark min-h-screen items-center">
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
        {}
        <div className="my-34 grid w-full grid-cols-1 gap-gutter lg:grid-cols-3 lg:gap-x-gutter-wide">
          {SPONSORS.map((logo) => (
            <div
              key={logo.src}
              className="flex h-28 items-center justify-start lg:h-36"
            >
              {}
              <a
                href={logo.url}
                target="_blank"
                rel="noreferrer noopener"
                className="block w-full max-w-[75%] transition-opacity hover:opacity-60"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-14 w-auto max-w-full object-contain lg:max-h-20"
                />
              </a>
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
