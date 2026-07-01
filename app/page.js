import MediaScrim from "@/components/2.custom/mediaScrim";
import FrostedCard from "@/components/2.custom/frostedCard";
import Fire from "@/components/icon/fire";
import PatchCheck from "@/components/icon/patch-check";
import HeartPulse from "@/components/icon/heart-pulse";
import WidgetGoogleHero from "@/components/2.custom/widget-google/widget.googleHero";
import Marquee from "@/components/2.custom/marquee";
import { CTA, CTAIcon, CTAWrap } from "@/components/2.custom/CTA";
import SectionSchedule from "../components/3.sections/sectionSchedule";
import { SectionPlayers } from "@/components/3.sections/sectionPlayers";
import { SectionReviews } from "@/components/3.sections/sectionReviews";
import { SectionBaseball } from "@/components/3.sections/sectionBaseball";
import { SectionCommunity } from "@/components/3.sections/sectionCommunity";
import { SectionClub } from "@/components/3.sections/sectionClub";
import { Footer } from "@/components/3.sections/footer";
import { CtaBar } from "@/components/2.custom/CTABar";

const Page = () => {
  return (
    <main>
      <CtaBar />
      <section className="bg-black dark relative min-h-screen w-full overflow-hidden">
        <img
          src="/static-hero.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <MediaScrim className="bg-stone-950/60 backdrop-saturate-[1.25]" />

        <p className="absolute top-0 left-0 text-white font-semibold text-h2 m-l">
          Les Minotaures
        </p>

        <img
          alt="Drapeau de Martigny"
          draggable={false}
          src="/martigny.svg"
          className="absolute top-0 right-0 h-20 md:h-(--icon-2xl) w-auto"
        />

        <div className="relative py-28 mt-12 md:mt- md:py-2xl flex flex-col justify-end md:justify-center mx-auto w-screen min-h-screen h-[110vh] md:h-screen md:max-w-400 px-page">
          <div className="grid grid-cols-12 gap-x-gutter *:col-start-1 *:col-span-12">
            <h1 className="col-span-12 mb-xs text-ink-2 text-h2 tracking-tight">
              La référence du baseball à Martigny, en Valais
            </h1>

            <h2 className="col-span-12 text-balance tracking-tight text-h1 text-white">
              Et si votre prochain coup de cœur, c’était le baseball ?
              <br />
              Il n’y a qu’une façon de le découvrir.
            </h2>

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

            <WidgetGoogleHero note={5} avis={13} />
            {/*         <p className="col-span-12 mt-xs text-cap text-white/70">
              Depuis 2008 · membre SBSF · membre Swiss Olympic
            </p>*/}

            <FrostedCard>
              <p className="text-white text-body">
                Vos 2 premiers entraînements
                <br />
                <span className="text-[#ff0000] font-medium text-[1.9em]">
                  sont OFFERTS !
                </span>
              </p>
            </FrostedCard>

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
          className="absolute bottom-0 left-0 w-full py-l"
          duration="40s"
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <p key={i} className="text-white/60 font-semibold text-h2">
              Les Minotaures de Martigny
            </p>
          ))}
        </Marquee>
      </section>
      <SectionBaseball />
      <section className="bg-surface-2">
        <div className="mx-auto grid max-w-content grid-cols-12 gap-x-gutter gap-y-m px-page py-2xl">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-h3">Pour vous faire découvrir notre sport,</p>
            <h2 className="text-h2 text-ink-1 lg:text-5xl mt-xs">
              Nous vous offrons 2 entraînements d’essai.
            </h2>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-6">
            <p className="text-h3 text-ink-1">
              Pour en profiter, c’est simple :
            </p>
            <ol className="mt-s flex flex-col gap-xs text-body text-ink-2 [&>li]:flex [&>li]:gap-s">
              <li>
                <span className="font-medium text-ink-1">#1</span>
                Réservez en quelques secondes
              </li>
              <li>
                <span className="font-medium text-ink-1">#2</span>
                Venez vous entraîner, nous fournissons le matériel
              </li>
              <li>
                <span className="font-medium text-ink-1">#3</span>
                Jouez, profitez, rencontrez, décidez
              </li>
            </ol>
          </div>
        </div>
      </section>
      <SectionSchedule />

      <SectionPlayers />
      <SectionReviews />
      <SectionCommunity />
      <SectionClub />
      <Footer />
    </main>
  );
};

export default Page;
