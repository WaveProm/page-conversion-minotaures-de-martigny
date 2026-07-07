import WidgetGoogleHero from "@/components/1.custom/widget-google/widget.googleHero";
import { CTA, CTAIcon, CTAWrap } from "@/components/1.custom/CTA";
import HeroSlideshow from "@/components/1.custom/heroSlideshow";
import { GrainGradientVeil } from "@/lib/shaders/grainGradientVeil";
import { Marquee } from "../1.custom/marquee/marquee";
import { MARQUEE_LOGOS } from "@/config/marquee";

export const Hero = () => {
  return (
    <section className="relative overflow-x-clip dark bg-black w-screen">
      <div className="sticky top-0 z-0 h-svh overflow-hidden">
        <HeroSlideshow />

        <GrainGradientVeil
          from="bottom"
          start={30}
          end={100}
          grain={2}
          strength={0.8}
        />
      </div>

      <div className="relative z-10 mt-[-100svh] flex min-h-svh flex-col justify-end px-page py-28 md:justify-start md:py-2xl">
        <div>
          {/**Temporary for tests */}
          <img
            src="/hero/logo-minotaures.svg"
            alt=""
            draggable={false}
            role="presentation"
            className="absolute top-0 right-0 h-16 md:h-24 w-auto my-3 md:mr-12 md:mt-6"
          />
          <img
            src="/martigny.svg"
            alt="Armoiries de Martigny"
            draggable={false}
            className="absolute top-0 left-0 pl-page h-20 md:h-(--icon-2xl) w-auto"
          />
        </div>

        <div className="grid grid-cols-12 gap-x-gutter *:col-start-1 *:col-span-12">
          <header className="flex flex-col gap-y-8 mt-22">
            <h1 className="col-span-12 text-[30px] font-semibold tracking-tighter text-white bg-transparent lg:text-[#111] lg:bg-white w-fit py-1 px-2">
              La référence du Baseball à Martigny, en Valais
            </h1>
            <h2 className="font-(family-name:--font-basement) uppercase col-span-12 tracking-tight font-medium leading-none text-white">
              {/* 1 span par ligne, taille en vw → même ratio + même position sur
                  desktop et mobile (technique du titre de la section offre).
                  Monte le vw d'une ligne courte pour élargir cette ligne. */}
              <span className="block text-[6.6vw]">Et si...</span>
              <span className="block text-[6.6vw]">votre</span>
              <span className="block text-[6.6vw]">prochain</span>
              <span className="block text-[6.6vw]">
                coup de <span className="text-[#ff0000]">cœur</span>,
              </span>
              <span className="block text-[6.6vw]">
                c’était le <span className="text-[#ff0000]">Baseball</span> ?
              </span>
            </h2>
          </header>

          <Marquee className="w-full py-l shrink-0" duration={"40s"}>
            {MARQUEE_LOGOS.map((logo) => (
              <img
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                className="h-14 w-auto"
              />
            ))}
          </Marquee>
          <div className="flex flex-col gap-y-2">
            <p className="col-span-12 tracking-tighter font-normal text-[30px] leading-none text-white">
              Il n’y a qu’une façon de le découvrir :
            </p>
            <h3 className="col-span-12 tracking-tight font-normal text-[40px] leading-none text-white">
              Profitez de{" "}
              <span className="text-[#ff0000] font-semibold">
                2 entraînements offerts !
              </span>
            </h3>
            <WidgetGoogleHero note={5} avis={13} className={""} />

            <CTAWrap className="">
              <CTA className="bg-[#ff0000] hover:bg-red-600">
                Je réserve mes essais offerts
                <CTAIcon src="/chevron-dots.svg" />
              </CTA>
              <CTA className="border border-white/20 bg-transparent backdrop-saturate-[1.5] hover:bg-transparent">
                +41 78 657 61 60
                <CTAIcon src="/chevron-dots.svg" />
              </CTA>
            </CTAWrap>
            {/** badge to add */}
          </div>
        </div>
      </div>
    </section>
  );
};

{
  /**
           <FrostedCard className={"mt-l"}>
            <ul className="flex flex-col gap-xs text-body text-ink-1 [&>li]:flex [&>li]:items-center [&>li]:gap-xs">
              <li>
                <Fire className="size-5 shrink-0 text-green-600" />
                Ouvert à tous dès 9 ans, enfants et adultes
              </li>
              <li>
                <PatchCheck className="size-5 shrink-0 text-green-600" />
                Tous niveaux, matériel fourni
              </li>
              <li>
                <HeartPulse className="size-5 shrink-0 text-green-600" />
                Club valaisan primé
              </li>
            </ul>
          </FrostedCard>
*/
}
{
  /**
          <FrostedCard>
            <p className="text-white text-body">
              Vos 2 premiers entraînements
              <br />
              <span className="text-[#ff0000] font-medium text-[1.9em]">
                sont OFFERTS !
              </span>
            </p>
          </FrostedCard>
          */
}
