import { CTAIcon, CTAWrap, ctaVariants } from "@/components/1.custom/CTA";
import { VenitianReveal } from "@/components/1.custom/venitianReveal/venitianReveal";
import HeroSlideshow from "@/components/1.custom/heroSlideshow";
import { MARQUEE_LOGOS } from "@/config/marquee";
import { GrainGradientVeil } from "@/lib/shaders/grainGradientVeil";
import { cn } from "@/lib/utils";
import FrostedCard from "../1.custom/frostedCard";
import { InscriptionTrigger } from "../1.custom/inscription/inscriptionTrigger";
import { Marquee } from "../1.custom/marquee/marquee";

export const Hero = () => {
  const fadeMask =
    "[mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]";
  return (
    <section
      className="relative overflow-x-clip dark bg-black w-screen"
      style={{
        minHeight:
          "calc(100lvh + env(safe-area-inset-top, 0px) + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <HeroSlideshow />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1"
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

      <div className="relative z-10 flex min-h-svh flex-col justify-end px-2.5 md:px-page pt-28 pb-[calc(env(safe-area-inset-bottom,0)+var(--space-l))] md:justify-start md:py-2xl">
        <div>
          <img
            src="/hero/logo-minotaures.svg"
            alt=""
            draggable={false}
            role="presentation"
            className="absolute top-0 right-0 h-16 md:h-24 w-auto m-3 md:mr-12 md:mt-6"
          />
          {/* Martigny donne la hauteur de reference. Le Valais est un bloc large
              (ratio 1.9 contre 1 pour Martigny) : a hauteur egale il doublerait
              en largeur, d'ou une hauteur reduite pour un poids visuel egal. */}
          <div className="absolute top-0 left-0 ml-2.5 md:ml-10 flex items-center gap-3 md:gap-4">
            <img
              src="/martigny.svg"
              alt="Armoiries de Martigny"
              draggable={false}
              className="h-20 md:h-(--icon-2xl) w-auto"
            />
            <img
              src="/logo-valais.svg"
              alt="Armoiries du Valais"
              draggable={false}
              className="h-10 md:h-14 w-auto"
            />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-gutter *:col-start-1 *:col-span-12">
          <header className="flex flex-col gap-y-8 mt-12 lg:mt-22">
            <h1 className="font-(family-name:--font-basement) uppercase col-span-12 tracking-tight font-medium leading-none text-white block text-[11vw] md:text-[6vw]">
              <span className="text-[#ff0000]">La</span>
              <br /> référence <br />
              du<span className="text-[#ff0000]"> Baseball </span>
              <br />
              en Valais
            </h1>
          </header>
          <p className="text-green-400 text-2xl font-semibold tracking-tighter">
            De 9 à 99 ans
          </p>

          <Marquee
            className="w-full py-l shrink-0 my-4 md:my-4"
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
            className={
              "flex flex-col w-full md:w-fit py-3 px-3 bg-green-800/20 border-white/10"
            }
          >
            <div className={`${fadeMask} w-0 min-w-full overflow-hidden`}>
              <div className="flex w-max animate-[offer-marquee_60s_linear_infinite]">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    aria-hidden={i !== 0}
                    className="whitespace-nowrap pr-4 uppercase text-xl md:text-2xl font-semibold tracking-tighter text-green-400"
                  >
                    2 entraînements offerts ! <span className="ml-2">🎊</span>
                  </span>
                ))}
              </div>
            </div>
            <CTAWrap className={"py-0 my-0"}>
              {/* Mobile : CTAs empiles, pleine largeur de la carte ; md: en ligne, largeur du contenu */}
              <InscriptionTrigger className="w-full max-w-none justify-center md:w-fit md:max-w-fit bg-[#ff0000] border border-white/25 font-medium">
                Je réserve mes essais offerts
                <CTAIcon src="/chevron-dots.svg" />
              </InscriptionTrigger>
              <a
                href="mailto:president@minotaures.ch"
                className={cn(
                  ctaVariants(),
                  "w-full max-w-none justify-center md:w-fit md:max-w-fit border border-white/10 bg-transparent font-medium",
                )}
              >
                En savoir plus : president@minotaures.ch
                <CTAIcon src="/chevron-dots.svg" />
              </a>
            </CTAWrap>
          </FrostedCard>
        </div>
      </div>

      <VenitianReveal />
    </section>
  );
};
