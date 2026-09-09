import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";
import { GrainGradientVeil } from "@/lib/shaders/grainGradientVeil";

export const SectionAutorite = () => {
  return (
    <section
      id="palmares"
      className="relative overflow-clip bg-[#111] lg:flex lg:min-h-svh lg:flex-col lg:justify-end"
    >
      <div className="relative z-10 mx-auto w-full max-w-content px-page py-2xl lg:max-w-none">
        <div className="flex flex-col">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none text-white mb-8">
            Plus qu'un club,
            {}
            <br className="lg:hidden" /> une{" "}
            <span className="text-[#ff0000]">famille</span>
          </h2>
          <p className="text-2xl text-white leading-none tracking-tight font-medium mb-4">
            Un club où le banc de touche n'existe pas.
          </p>

          {}
          <div className="flex flex-col gap-4 my-6">
            <img
              src="/champions2023.svg"
              alt="Sacrés champions romands 2023"
              draggable={false}
              className="h-auto w-full max-w-104 lg:max-w-136"
            />
            <img
              src="/3e2024.svg"
              alt="3e du championnat suisse en 2024"
              draggable={false}
              className="h-auto w-full max-w-104 lg:max-w-136"
            />

            <p className="flex items-center gap-x-3 mt-4 text-3xl text-white tracking-tight font-semibold">
              <span>+</span>
              <img
                src="/15.svg"
                alt="15"
                draggable={false}
                className="h-12 w-auto lg:h-14"
              />
              <span>ans d'existence</span>
            </p>
          </div>

          <CTAGroup variant="light" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[-100svh] bottom-[-100svh] z-[1] hidden lg:block"
      >
        <div className="sticky top-0 h-svh">
          <GrainGradientVeil
            from="bottom"
            start={40}
            end={100}
            grain={2}
            strength={0.8}
            style={{ transform: "translateZ(0)" }}
          />
        </div>
      </div>

      <div className="relative w-full lg:absolute lg:inset-0 lg:z-0">
        <Image
          src="/hero/champions-romands.jpg"
          alt="L'équipe des Minotaures de Martigny, sacrée championne romande en 2023"
          width={1080}
          height={675}
          loading="lazy"
          sizes="100vw"
          className="h-auto w-full lg:h-full lg:object-cover"
        />
      </div>
    </section>
  );
};
