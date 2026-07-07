import { MARQUEE_SOUTIENS } from "@/config/marquee";
import { Marquee } from "../1.custom/marquee/marquee";
import Image from "next/image";

export const SectionSponsoring = () => {
  return (
    <section className="flex dark min-h-screen items-center">
      <div className="mx-auto w-full max-w-content px-page py-2xl">
        {/** 
         <Image
          src="/minotaures-junior.jpg"
          alt="L'équipe des Minotaures de Martigny, sacrée championne romande en 2023"
          width={1080}
          height={675}
          loading="lazy"
          sizes="(min-width: 64rem) 1200px, 100vw"
          className="mt-l h-auto w-full"
        />
        */}

        <div className="grid grid-cols-3 gap-x-gutter-wide">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none col-span-full lg:col-span-1">
            Ils font vivre le club
          </h2>

          <p className="col-span-full lg:col-span-2 lg:col-start-2 text-[28px] text-ink-1  mt-s lg:mt-0 leading-normal tracking-tight">
            Derrière chaque maillot et chaque entraînement offert, ce sont eux.
            La Ville de Martigny, qui met ses terrains à disposition. Les
            entreprises et les commerces locaux, qui financent l'équipement et
            accompagnent le club. Grâce à eux, le baseball est accessible à tous
            à Martigny.
            <br />
            <br />
            Chacune de nos victoires est aussi la leur.
          </p>
        </div>
        <Marquee className="w-full my-34">
          {MARQUEE_SOUTIENS.map((logo) => (
            <img
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              className="h-14 w-auto"
            />
          ))}
        </Marquee>
        <h3 className="col-span-full text-h3 lg:col-span-1 tracking-tight leading-none">
          Merci de leur soutiens.
        </h3>
      </div>
    </section>
  );
};
