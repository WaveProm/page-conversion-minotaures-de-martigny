import Image from "next/image";
import { ImmersiveScroll } from "@/components/1.custom/immersiveScroll";
import { PinAtEnd } from "@/components/1.custom/pinAtEnd";
import { SectionClub } from "@/components/2.sections/sectionClub";
import ArrowUpRight from "@/components/icon/arrow-up-right";
import { PRESS } from "@/config/press";
import { GrainVeil } from "@/lib/shaders/grainVeil";

const GrainScrim = () => (
  <GrainVeil
    color="26, 17, 17"
    strength={0.6}
    grain={2}
    style={{
      opacity: "min(1, calc(var(--p) * 2))",

      transform: "translateZ(0)", // Couche GPU dédiée, ne pas supprimer
      willChange: "opacity",
    }}
  />
);

const Label = ({ children }) => {
  return (
    <h4 className="font-semibold tracking-tight text-[24px] text-[#ff0000] bg-white w-fit px-1 py-1 leading-none">
      {children}
    </h4>
  );
};

export const SectionCommunity = () => {
  return (
    <ImmersiveScroll className="relative bg-transparent">
      {/* lvh + inset bas, jamais svh : une boite svh laisse une bande sous la
          toolbar iOS 26 des qu'elle se retracte (meme correctif que le hero).
          PinAtEnd garde son propre calcul en svh : c'est le declencheur du gel
          (bord bas visible), pas la couverture de peinture — ne pas unifier. */}
      <div
        className="sticky top-0 z-0 overflow-hidden"
        style={{
          height: "calc(100lvh + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <div className="absolute inset-0">
          <Image
            src="/hero/communaute-minotaures.jpg"
            alt="Les Minotaures de Martigny lors d'une action dans la communauté"
            fill
            quality={100}
            loading="lazy"
            className="object-cover object-top"
          />
        </div>

        <GrainScrim />
      </div>

      {/* Rythme vertical : la gouttiere pose 3rem entre chaque bloc. Les deux
          ecarts qui s'en ecartent ajoutent leur delta en padding — 1rem sous la
          presse (soit 4rem entre les deux parties), 7rem sous les cartes pour
          fermer la section. */}
      <PinAtEnd className="dark bg-transparent z-10 flex flex-col justify-center min-h-svh max-w-content mx-auto gap-[3rem] px-page">
        <h2
          id="le-club-en-valais"
          className="font-semibold leading-none tracking-tighter text-5xl text-white mb6 "
        >
          Depuis 2008, nous faisons vivre le baseball en Valais
        </h2>
        <section>
          <div className="mx-auto grid w-full grid-cols-1 gap-x-gutter-wide gap-y-xl pb-[1rem] lg:grid-cols-3">
            <header className="lg:col-span-3">
              <h3
                id="presse"
                className="font-semibold text-[36px] tracking-tighter text-white"
              >
                Dans la presse
              </h3>
            </header>

            {PRESS.map((media) => (
              <div key={media.outlet}>
                <img
                  src={media.logo}
                  alt={media.outlet}
                  draggable={false}
                  className="h-8 w-auto"
                />
                <ul className="mt-m flex flex-col gap-s">
                  {media.articles.map((article) => (
                    <li key={article.url}>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group block"
                      >
                        <p className="text-[20px] text-ink-1 group-hover:text-blue-500">
                          {article.title}

                          <ArrowUpRight className="ml-1 inline size-3 align-center" />
                        </p>
                        {article.date && (
                          <p className="mt-xs text-cap text-ink-2">
                            {article.date}
                          </p>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <h3 className="font-semibold text-[36px] tracking-tighter">
          Au-delà du terrain
        </h3>

        <div className="grid grid-cols-1 gap-y-2xl pb-[7rem] lg:grid-cols-2 lg:items-start lg:gap-x-2xl">
          <div>
            <Label>La Colonie de Ravoire</Label>

            <p className="mt-xs text-[22px] text-white">
              À la colonie de Ravoire, on fait découvrir le baseball aux enfants
              pendant leurs vacances d’été. Pour beaucoup, c’est une première :
              un sport d’équipe, de stratégie, dehors, loin des écrans.
            </p>
          </div>

          <div>
            <Label>Dans les écoles</Label>

            <p className="mt-xs text-[22px] text-white">
              On amène le baseball là où il n’arrive jamais seul : dans les
              écoles. Le temps d’une initiation, les enfants jouent et
              découvrent l'esprit d'équipe.
            </p>
          </div>

          <div>
            <Label>Les Junior Days</Label>

            <p className="mt-xs text-[22px] text-white">
              Aux Junior Days de Martigny, on plante notre cage de frappe en
              plein cœur du CERM. Des centaines d’enfants s’y sont arrêtés pour
              lancer et batter pour la première fois.
            </p>
          </div>

          <div>
            <Label>Martigny ville propre</Label>

            <p className="mt-xs text-[22px] text-white">
              La Ville de Martigny met ses infrastructures à notre disposition
              toute l’année. On lui rend la pareille : quand elle lance Martigny
              ville propre, on enfile les gants et on nettoie la ville avec ses
              habitants.
            </p>
          </div>
        </div>
      </PinAtEnd>

      {/* La VRAIE section suivante joue le couvercle : opaque (z-20), elle remonte
          par-dessus la scène figée et la recouvre. Rien ne translate tant que
          c'est visible → zéro repaint, zéro flash. Hors du `dark` du contenu,
          donc elle garde son thème clair. */}
      <div className="relative z-20">
        <SectionClub />
      </div>
    </ImmersiveScroll>
  );
};
