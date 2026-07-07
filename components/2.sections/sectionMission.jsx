import Image from "next/image";

// Visuel 4:5 => split 1/2

export const SectionMission = () => {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-1 gap-x-24 gap-y-l lg:grid-cols-2">
          <div className="flex flex-col gap-m lg:order-2">
            <h2 className="text-[48px] tracking-tight leading-none font-semibold text-[#111111]">
              Pourquoi le baseball ?
            </h2>
            <h3 className="text-[30px] font-medium text-[#111111] tracking-tight">
              Pour façonner notre jeunesse
            </h3>

            <p className="text-[24px] text-[#222222] leading-normal tracking-tight">
              Le sport transforme. <br />
              Un enfant qui bouge est sain, heureux, réussit mieux à l'école
              comme dans sa vie. Pourtant, seul 1 enfant sur 5 bouge assez pour
              bien grandir.
            </p>

            <p className="text-[24px] text-[#222222] leading-normal tracking-tight">
              Notre mission : inverser cette tendance en rendant le sport
              accessible à tous. Avec les écoles, les organisations et les
              autres clubs, nous mettons les enfants en mouvement, partout en
              Suisse.
            </p>
            <p className="text-[24px] text-[#222222] leading-normal tracking-tight">
              Le baseball est fait pour ça. On court, on lance, on frappe. Dans
              l'équipe, chaque enfant a un rôle. Et un enfant qui a un rôle
              prend confiance.
            </p>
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
