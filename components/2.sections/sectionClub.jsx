import Image from "next/image";

export const SectionClub = () => {
  return (
    <section className="bg-white border-t">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-3 gap-x-gutter-wide">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none col-span-full text-[#111111] lg:col-span-1">
            Le club
          </h2>

          <p className="col-span-full lg:col-span-2 lg:col-start-2 text-[26px] text-ink-1 font-normal mt-s lg:mt-0 leading-normal tracking-tight">
            Tout commence le 13 septembre 2008 : des passionnés, le soutien de
            la ville, et la passion du baseball.
            <br />
            <br />
            Le club trouve sa maison au Stade d'Octodure et dispute son 1
            <span className="align-super text-[17px]">er </span>
            championnat officiel en 2009. Saison après saison, les Minotaures
            progressent : sacrés champions romands en 2023, puis sur le podium
            national l'année suivante, 3
            <span className="align-super text-[17px]">èmes</span> du championnat
            suisse de 1<span className="align-super text-[17px]">ère</span>{" "}
            ligue.
            <br />
            <br />
            Aujourd'hui, l'histoire continue, écrite par une trentaine de
            joueurs unis par un sport exceptionnel.
          </p>
        </div>
        <Image
          src="/hero/champions-romands.jpg"
          alt="L'équipe des Minotaures de Martigny, sacrée championne romande en 2023"
          width={1080}
          height={675}
          loading="lazy"
          sizes="(min-width: 64rem) 1200px, 100vw"
          className="mt-l h-auto w-full"
        />

        <p className="my-s mx-xs text-cap text-ink-2">
          Les Minotaures de Martigny sacrés champions romands en 2023.
        </p>
      </div>
    </section>
  );
};
