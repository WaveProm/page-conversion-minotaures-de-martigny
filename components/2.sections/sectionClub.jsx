import Image from "next/image";

// Section autonome — L'histoire du club (clôture la page avant le footer).
export const SectionClub = () => {
  return (
    <section className="bg-surface-1">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-12 gap-x-gutter">
          <h2 className="col-span-12 text-h2 text-ink-2 lg:col-span-3">
            Le club
          </h2>

          <p className="col-span-12 mt-s text-body text-ink-2 lg:col-span-7 lg:col-start-5 lg:mt-0">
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
          src="/hero/champions-romands.avif"
          alt="L'équipe des Minotaures de Martigny, sacrée championne romande en 2023"
          width={1080}
          height={675}
          loading="lazy"
          sizes="(min-width: 64rem) 1200px, 100vw"
          className="mt-l h-auto w-full"
        />
        <p className="mt-s text-cap text-ink-2">
          Les Minotaures de Martigny sacrés champions romands en 2023.
        </p>
      </div>
    </section>
  );
};
