import { CTA, CTAIcon, CTAWrap } from "@/components/1.custom/CTA";
import HeroSlideshow from "@/components/1.custom/heroSlideshow";
import Stars from "@/components/1.custom/widget-google/widget.stars";
import { MARQUEE_LOGOS } from "@/config/marquee";
import { GrainGradientVeil } from "@/lib/shaders/grainGradientVeil";
import FrostedCard from "../1.custom/frostedCard";
import { InscriptionTrigger } from "../1.custom/inscription/inscriptionTrigger";
import { Marquee } from "../1.custom/marquee/marquee";
import WidgetGoogleHero from "../1.custom/widget-google/widget.googleHero";

export const Hero = () => {
  return (
    <section
      className="relative overflow-x-clip dark bg-black w-screen"
      style={{
        // Premier ecran PHYSIQUE complet : sur iOS 26, aucune unite viewport
        // (svh/lvh/dvh) n'atteint les bords de l'ecran — les safe areas sont
        // HORS du viewport. lvh (toolbar retractee) + les deux insets = ecran.
        minHeight:
          "calc(100lvh + env(safe-area-inset-top, 0px) + env(safe-area-inset-bottom, 0px))",
      }}
    >
      {/* Fond en FLUX NORMAL (doctrine apple.com : jamais fixed/sticky pour un
          fond — boite svh trop courte par construction + bugs sticky iOS 26 =
          les bandes noires). L'image couvre TOUTE la section, la section couvre
          tout le premier ecran : plus aucun pixel laisse au body. */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <HeroSlideshow />
      </div>

      {/* Voile halftone : SEUL element epingle a l'ecran. sticky scope par un
          parent absolute → zero impact de flux, pas de marge negative couplee.
          Le sticky lui-meme ne porte AUCUN fond : Safari 26 echantillonne les
          fonds des fixed/sticky pres des bords pour teinter sa toolbar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <div
          className="sticky top-0"
          style={{
            height: "calc(100lvh + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <GrainGradientVeil
            from="bottom"
            start={30}
            end={100}
            grain={2}
            strength={0.8}
          />
        </div>
      </div>

      <div className="relative z-10 flex min-h-svh flex-col justify-end px-2.5 md:px-page py-28 md:justify-start md:py-2xl">
        <div>
          <img
            src="/hero/logo-minotaures.svg"
            alt=""
            draggable={false}
            role="presentation"
            className="absolute top-0 right-0 h-16 md:h-24 w-auto m-3 md:mr-12 md:mt-6"
          />
          <img
            src="/martigny.svg"
            alt="Armoiries de Martigny"
            draggable={false}
            className="absolute top-0 left-0 ml-2.5 md:ml-10 h-20 md:h-(--icon-2xl) w-auto"
          />
        </div>

        <div className="grid grid-cols-12 gap-x-gutter *:col-start-1 *:col-span-12">
          <header className="flex flex-col gap-y-8 mt-12 lg:mt-22">
            <h1 className="font-(family-name:--font-basement) uppercase col-span-12 tracking-tight font-medium leading-none text-white">
              <span className="block text-[11vw] md:text-[5.5vw]">
                La référence <br />
                du<span className="text-[#ff0000]"> Baseball </span>
                <br />
              </span>
              <span className="block text-[11vw] md:text-[5.5vw]">
                à <span className="text-[#ff0000]"> Martigny</span>,
                <br /> en Valais
              </span>
            </h1>
          </header>
          <p className="text-green-400 text-2xl font-semibold tracking-tighter">
            De 9 à 99 ans · Aucun niveau requis
          </p>

          <Marquee
            className="w-full py-l shrink-0 my-4 md:my-8"
            duration={"40s"}
          >
            {MARQUEE_LOGOS.map((logo) => (
              <img
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                className="h-14 w-auto"
              />
            ))}
          </Marquee>

          <FrostedCard
            className={"flex flex-col py-3 px-3 bg-transparent border-white/15"} //mobile : mettre sur la baseline du hero
          >
            <h3 className="uppercase text-xl md:text-2xl leading-[1.2] font-semibold tracking-tighter text-white w-fit px-2 mb-2">
              <span className="mr-2.5">⚾️</span>Profitez de 2 entraînements{" "}
              <span className="text-green-400 uppercase">
                offerts ! <span className="ml-2">🎊</span>
              </span>
            </h3>
            <CTAWrap className={"py-0 my-0"}>
              {" "}
              {/** Mobile : les CTAs doivent prendre toute la largeur de la frosted card */}
              <InscriptionTrigger className="bg-[#ff0000] border border-white/25 font-medium">
                Je réserve mes essais offerts
                <CTAIcon src="/chevron-dots.svg" />
              </InscriptionTrigger>
              <CTA className="border border-white/20 bg-transparent font-medium">
                En savoir plus : 078 657 61 60
                <CTAIcon src="/chevron-dots.svg" />
              </CTA>
            </CTAWrap>
          </FrostedCard>
        </div>
      </div>
    </section>
  );
};
