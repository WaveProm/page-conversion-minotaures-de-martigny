import Image from "next/image";

export const SectionBaseball = () => {
  return (
    <>
      <section className="relative w-full h-full overflow-hidden lg:flex lg:min-h-screen lg:items-center bg-white">
        <div className="hidden lg:absolute lg:inset-y-0 lg:right-0 lg:top-20 lg:block lg:w-[60%] lg:h-[120vh]">
          <Image
            src="/baseball-player.jpg"
            alt="Joueur des Minotaures de Martigny en plein élan, balle de baseball en main"
            fill
            quality={75}
            loading="eager"
            sizes="55vw"
            className="object-cover object-[0%_0%]"
          />
        </div>

        <div className="relative mx-auto w-full max-w-content px-page pt-2xl">
          <div className="grid grid-cols-12 gap-x-gutter">
            <div className="col-span-12 lg:col-span-5">
              <h2 className="text-h2 text-ink-1">Pourquoi le Baseball ?</h2>
              <p className="mt-s text-body text-ink-2">
                Frapper, courir, marquer.
                <br />
                Simple à comprendre, addictif à jouer.
                <br />
                Accessible dès le premier entraînement, dès 9 ans.
              </p>

              <div className="relative mt-xl -mx-page h-[58vh] overflow-hidden lg:hidden">
                <Image
                  src="/baseball-player.jpg"
                  alt="Joueur des Minotaures de Martigny en plein élan, balle de baseball en main"
                  fill
                  quality={75}
                  loading="eager"
                  sizes="55vw"
                  className="object-cover object-[-50%_0%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
