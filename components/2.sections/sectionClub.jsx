import Image from "next/image";

export const SectionClub = () => {
  return (
    <section className="bg-surface-1">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-3 gap-x-gutter-wide">
          <h2 className="col-span-full text-h2 text-ink-2 lg:col-span-1">
            Le club
          </h2>

          <p className="col-span-full mt-s text-body text-ink-2 lg:col-span-2 lg:col-start-2 lg:mt-0">
            Tout commence le 13 septembre 2008 :
            <br />
            <br />
            quelques passionnés, le soutien de la ville, et l'envie de faire
            exister le baseball à Martigny.
            <br />
            <br />
            Le club trouve sa maison au Stade d'Octodure et dispute son premier
            championnat officiel en 2009.
            <br />
            <br />
            Saison après saison, les Minotaures progressent :
            <br />
            <br />
            sacrés champions romands en 2023, puis sur le podium national
            l'année suivante, 3es du championnat suisse de 1ère ligue.
            <br />
            <br />
            Aujourd'hui, l'histoire continue, avec une trentaine de joueurs
            actifs.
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
        <blockquote className="border-l-3 border-[#1b1b1b]/20 ">
          <p className="my-s mx-xs text-cap text-ink-2">
            Les Minotaures de Martigny sacrés champions romands en 2023.
          </p>
        </blockquote>
      </div>
    </section>
  );
};
