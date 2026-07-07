import Image from "next/image";

// Visuel 4:5 => split 1/2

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
              Jusqu'où irez-vous ?
            </h3>
            <p>
              Le baseball est l'un des sports les plus exclusifs de Suisse : une
              poignée de clubs dans tout le pays. Y jouer, c'est déjà entrer
              dans un cercle que peu connaissent.
            </p>
            <p>
              On y entre tous par la même porte : une batte, une balle, un
              premier swing maladroit. Puis, un jour, la balle claque sur votre
              batte, file au-dessus du terrain, et toute l'équipe se lève.
            </p>
            <p>
              Ce jour-là, vous jouez pour gagner.
              <br />
            </p>
            <p>
              Au bout, il y a le championnat suisse. <br />
              Le même jeu qui remplit les stades de New York à Tokyo, joué ici,
              sous les couleurs des Minotaures. Peu de gens, en Suisse, peuvent
              dire qu'ils jouent au baseball. À vous de tenter le coup.
            </p>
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
