<section className="dark relative w-full overflow-hidden  min-h-[110vh] lg:flex lg:items-center">
  <div className="relative isolate h-[110vh] w-full lg:absolute lg:inset-y-0 left-[-10%] lg:bottom-[-350] lg:left-[-350] lg:h-auto lg:w-[70%]">
    <Image
      src="/playeuse-immersive.png"
      alt="Joueuse des Minotaures de Martigny attrapant une balle"
      fill
      className="object-cover object-bottom lg:object-bottom-left saturate-0"
    />

    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(100% 155% at 0% 120%, #000, transparent 100%)",

        maskImage: "url(/playeuse-immersive.png)",
        WebkitMaskImage: "url(/playeuse-immersive.png)",
        maskSize: "cover",
        WebkitMaskSize: "cover",
        maskPosition: "center bottom",
        WebkitMaskPosition: "center bottom",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(100% 155% at 0% 120%, #000, transparent 100%)",

        maskImage: "url(/playeuse-immersive.png)",
        WebkitMaskImage: "url(/playeuse-immersive.png)",
        maskSize: "cover",
        WebkitMaskSize: "cover",
        maskPosition: "center bottom",
        WebkitMaskPosition: "center bottom",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  </div>

  <div className="relative mx-auto w-full max-w-content px-page py-2xl">
    <div className="grid grid-cols-12 gap-x-gutter">
      <div className="col-span-12 lg:col-span-5 lg:col-start-8">
        <h2
          style={{
            backgroundImage:
              "radial-gradient(300% 250% at 160% 20%, #ff0000, color-mix(in oklab, #000000, black 50%) 80%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            filter: "saturate(150%) brightness(125%)",
          }}
          className="text-h1 lg:text-[72px] lg:font-normal tracking-[-0.04em] leading-none"
        >
          Nous rejoindre,
          <br />
          c'est simple
        </h2>
        <ol className="[&>li]:flex [&>li]:gap-s">
          <li className="mt-xs text-xl font-medium text-white">
            <span className="font-medium text-ink-1">#1</span> Réservez,
          </li>
          <li className="mt-xs text-xl font-medium text-white">
            <span className="font-medium text-ink-1">#2</span> Venez,
          </li>
          <li className="mt-xs text-xl font-medium text-white">
            <span className="font-medium text-ink-1">#3</span> Jouez.
          </li>
        </ol>
      </div>
    </div>
  </div>

  {/* Crédential — bas-gauche : mention + logo Swiss Olympic */}
  <div className="absolute bottom-0 left-0 z-10 m-l flex flex-col px-page ">
    <h3 className="text-2xl font-medium text-ink-1">Club Membre</h3>
    <img
      src="/swissolympic.svg"
      alt="Membre de Swiss Olympic"
      draggable={false}
      className="h-22 w-auto -translate-x-2"
    />
  </div>
</section>;
