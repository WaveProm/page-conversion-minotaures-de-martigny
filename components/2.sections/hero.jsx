import HeroSlideshow from "@/components/1.custom/heroSlideshow";
import MediaScrim from "@/components/1.custom/mediaScrim";
import FrostedCard from "@/components/1.custom/frostedCard";
import Fire from "@/components/icon/fire";
import PatchCheck from "@/components/icon/patch-check";
import HeartPulse from "@/components/icon/heart-pulse";
import WidgetGoogleHero from "@/components/1.custom/widget-google/widget.googleHero";
import { CTA, CTAIcon, CTAWrap } from "@/components/1.custom/CTA";
import { Marquee } from "../1.custom/marquee/marquee";
import { MARQUEE_LOGOS } from "@/config/marquee";

// Logos du marquee (federations + partenaires). Contenu de page : il descend du
// point d'usage ; le composant Marquee reste generique.

export const Hero = () => {
  return (
    <section className="bg-black relative min-h-screen w-full overflow-hidden dark">
      <HeroSlideshow />
      <MediaScrim className="bg-stone-950/40" />
      <img
        src="/hero/logo-minotaures.svg"
        alt=""
        className="absolute top-0 left-0 h-16 md:h-24 w-auto md:mx-12 md:my-6 mx-6 my-3"
      />

      <img
        alt="Armoiries de Martigny"
        draggable={false}
        src="/martigny.svg"
        className="absolute top-0 right-0 h-20 md:h-(--icon-2xl) w-auto"
      />

      <div className="relative py-28 mt-12 md:mt- md:py-2xl flex flex-col justify-end md:justify-center mx-auto w-screen min-h-screen h-[110vh] md:h-screen md:max-w-400 px-page">
        <div className="grid grid-cols-12 gap-x-gutter *:col-start-1 *:col-span-12">
          <header>
            <h1 className="col-span-12 mb-xs text-ink-2 text-h2 tracking-tight">
              La référence du baseball à Martigny, en Valais
            </h1>

            <h2 className="col-span-12 text-balance tracking-tight text-h1 text-white">
              Et si votre prochain coup de cœur, c’était le baseball ?
              <br />
              Il n’y a qu’une façon de le découvrir.
            </h2>
          </header>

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

          <FrostedCard>
            <p className="text-white text-body">
              Vos 2 premiers entraînements
              <br />
              <span className="text-[#ff0000] font-medium text-[1.9em]">
                sont OFFERTS !
              </span>
            </p>
          </FrostedCard>

          <WidgetGoogleHero note={5} avis={13} />

          <CTAWrap className="mt-l text-ink-1">
            <CTA className="bg-red-600/75 hover:bg-red-600">
              <Fire className="size-5 shrink-0" />
              Je réserve mes essais offerts
              <CTAIcon src="/chevron-dots.svg" />
            </CTA>
            <CTA className="border border-white/20 bg-transparent backdrop-saturate-[1.5] hover:bg-transparent">
              +41 78 657 61 60
              <CTAIcon src="/chevron-dots.svg" />
            </CTA>
          </CTAWrap>

          <p className="col-span-12 mt-xs text-cap text-white/60">
            Sans engagement · On répond à toutes vos questions
          </p>
        </div>
      </div>

      <Marquee
        className="absolute bottom-0 left-0 w-full py-l shrink-0"
        duration="40s"
      >
        {MARQUEE_LOGOS.map((logo) => (
          <img
            key={logo.src}
            src={logo.src}
            alt={logo.alt}
            className="h-14 w-auto px-6"
          />
        ))}
      </Marquee>
    </section>
  );
};
