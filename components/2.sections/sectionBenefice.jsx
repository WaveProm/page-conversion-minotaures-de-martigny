import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";
import ArrowRightCircleFill from "@/components/icon/arrow-right-circle-fill";

export const SectionBenefice = () => {
  return (
    <section id="le-baseball" className="dark">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-1 gap-x-24 gap-y-l lg:grid-cols-2">
          <div className="flex flex-col gap-m lg:order-2 [&>p]:text-[24px] [&>p]:leading-normal [&>p]:tracking-tight">
            <h2 className="text-[48px] tracking-tighter leading-none font-semibold">
              Commence un sport exceptionnel et...
            </h2>

            {/* Puces : meme calage que la section Probleme — la pastille est
                centree sur les capitales et non sur les minuscules. 10px = la
                moitie de size-5, a recalculer si la taille de l'icone change. */}
            <p>
              <ArrowRightCircleFill className="mr-2 inline size-5 align-[calc(0.5cap-10px)] text-[#ff0000]" />
              Gagne en assurance grâce à un jeu où chacun brille
            </p>
            <p>
              <ArrowRightCircleFill className="mr-2 inline size-5 align-[calc(0.5cap-10px)] text-[#ff0000]" />
              Rejoins une équipe qui compte sur toi
            </p>
            <p>
              <ArrowRightCircleFill className="mr-2 inline size-5 align-[calc(0.5cap-10px)] text-[#ff0000]" />
              Deviens un stratège et un athlète
            </p>

            <CTAGroup variant="light" />
          </div>

          <figure className="flex flex-col lg:order-1">
            <div className="relative">
              <Image
                src="/minotaures-boudet.jpg"
                alt="Un joueur des Minotaures posant batte en mains"
                width={1080}
                height={1350}
                quality={100}
                loading="lazy"
                sizes="(min-width: 64rem) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>

            {/* Legende en polaroide : rectangle rouge colle sous la photo. Le
                <br /> final de l'ancienne legende est retire : dans un bloc a
                fond plein, il creerait une ligne vide visible. */}
            <figcaption className="bg-[#ff0000] px-m py-s text-[18px] font-medium text-white">
              Un Minotaure frappe fort.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
