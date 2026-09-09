import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";
import ArrowRightCircleFill from "@/components/icon/arrow-right-circle-fill";

export const SectionProbleme = () => {
  return (
    <section id="pour-qui" className="bg-white">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-1 gap-x-24 gap-y-l lg:grid-cols-2">
          <div className="flex flex-col gap-m lg:order-2">
            <h2 className="text-[48px] tracking-tight leading-none font-semibold text-[#111111]">
              Est-ce que ça te parle ?
            </h2>

            {/* Puces : `align-middle` centrait la pastille sur la hauteur des
                minuscules, donc trop bas. `calc(0.5cap - 10px)` la centre sur
                les capitales — 10px = la moitie de size-5, a recalculer si la
                taille de l'icone change. */}
            <p className="text-2xl text-[#222222] leading-normal tracking-tight">
              <ArrowRightCircleFill className="mr-2 inline size-5 align-[calc(0.5cap-10px)] text-[#ff0000]" />
              Tu veux faire partie d'une équipe soudée ?
            </p>
            <p className="text-2xl text-[#222222] leading-normal tracking-tight">
              <ArrowRightCircleFill className="mr-2 inline size-5 align-[calc(0.5cap-10px)] text-[#ff0000]" />
              Tu veux prendre du plaisir, sans pression ?
            </p>
            <p className="text-2xl text-[#222222] leading-normal tracking-tight">
              <ArrowRightCircleFill className="mr-2 inline size-5 align-[calc(0.5cap-10px)] text-[#ff0000]" />
              Tu cherches à te challenger et à te dépasser ?
            </p>

            <CTAGroup variant="light" />
          </div>

          <figure className="flex flex-col lg:order-1">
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

            {/* Legende en polaroide : rectangle rouge colle sous la photo. */}
            <figcaption className="bg-[#ff0000] px-m py-s text-[18px] font-medium text-white">
              Un bon entraîneur change un match.
              <br />
              Un grand entraîneur change une vie.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
