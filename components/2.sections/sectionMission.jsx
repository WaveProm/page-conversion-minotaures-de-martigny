import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";

export const SectionMission = () => {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-1 gap-x-24 gap-y-l lg:grid-cols-2">
          <div className="flex flex-col gap-m lg:order-2">
            <h2 className="text-[48px] tracking-tight leading-none font-semibold text-[#111111]">
              Pourquoi le baseball ?
            </h2>
            <h3 className="text-[30px] font-medium tracking-tight">
              Si tu as de 9 à 99 ans :
            </h3>
            <p className="text-2xl text-[#222222] leading-normal tracking-tight">
              Gagne en assurance grâce à un jeu où chacun brille sur le terrain.
            </p>
            <p className="text-2xl text-[#222222] leading-normal tracking-tight">
              Pratique un sport aussi athlétique que stratégique.
            </p>
            <p className="text-2xl text-[#222222] leading-normal tracking-tight">
              Rejoins une équipe qui compte sur toi.
            </p>

            <CTAGroup variant="light" className="mt-l" />
          </div>

          <div className="flex flex-col lg:order-1">
            <div className="relative">
              <Image
                src="/minotaures-coach.jpg"
                alt="Un entraîneur des Minotaures encadrant de jeunes joueurs"
                width={1080}
                height={1350}
                loading="lazy"
                sizes="(min-width: 64rem) 50vw, 100vw"
                className="h-auto w-full"
              />
              <span className="pointer-events-none absolute bottom-4 left-4 z-10 text-cap font-medium text-white mix-blend-overlay">
                @PHOTOKAN
              </span>
            </div>

            <small className="text-[#333333] mt-4 text-[18px]">
              Un bon entraîneur change un match.
              <br />
              Un grand entraîneur change une vie.
            </small>
          </div>
        </div>
      </div>
    </section>
  );
};
