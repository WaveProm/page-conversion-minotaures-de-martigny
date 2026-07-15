import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";

export const SectionElite = () => {
  return (
    <section className="dark">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-1 gap-x-24 gap-y-l lg:grid-cols-2">
          <div className="flex flex-col gap-m lg:order-2 [&>p]:text-[24px] [&>p]:leading-normal [&>p]:tracking-tight">
            <h2 className="text-[48px] tracking-tighter leading-none font-semibold">
              Jouer pour gagner.
            </h2>
            <h3 className="text-[30px] font-medium tracking-tight">
              Jusqu'où iras-tu ?
            </h3>

            <p>La balle claque sur ta batte et toute ton équipe se lève.</p>
            <p>
              Tu joues pour gagner.
              <br />
            </p>
            <p>Tu participes au championnat suisse. </p>
            <p>
              Le même jeu qui remplit les stades de New York à Tokyo, joué ici,
              sous les couleurs des Minotaures.
            </p>
            <p>À toi de tenter le coup.</p>

            <CTAGroup variant="dark" className="mt-l" />
          </div>

          <div className="flex flex-col lg:order-1">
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

            <small className="text-[#333333] mt-4 text-[18px]">
              Un Minotaure frappe fort.
              <br />
            </small>
          </div>
        </div>
      </div>
    </section>
  );
};
