import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";
import { GrainGradientVeil } from "@/lib/shaders/grainGradientVeil";

// Mobile : titre + copy au-dessus, visuel bord a bord en dessous (ordre du DOM).
// A partir de lg : visuel en fond plein ecran, contenu en overlay en bas a gauche,
// texte libre sur toute la largeur.
//
// TROIS COUCHES distinctes, de bas en haut : image (z-0), voile (z-1), contenu
// (z-10). Le voile est EPINGLE au haut de l'ECRAN pendant que le reste defile
// (patron de sectionCommunity) : sa trame de 2px scintille si elle defile. La
// section ne faisant qu'un ecran, sa couche deborde d'un ecran en haut et en bas
// pour donner de la course au sticky ; la section rogne avec overflow-clip (clip,
// jamais hidden : hidden casserait l'epinglage). Le sticky ne porte AUCUN fond
// (Safari echantillonne les fonds des elements epingles pour teinter sa toolbar).
export const SectionAutorite = () => {
  return (
    <section className="relative overflow-clip bg-white lg:flex lg:min-h-svh lg:flex-col lg:justify-end">
      <div className="relative z-10 mx-auto w-full max-w-content px-page py-2xl lg:max-w-none">
        <div className="flex flex-col gap-m">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none text-[#111111] lg:text-white">
            Champions romands. Et une vraie famille.
          </h2>

          <p className="text-2xl text-[#222222] leading-normal tracking-tight lg:text-white">
            Champions romands 2023
          </p>
          <p className="text-2xl text-[#222222] leading-normal tracking-tight lg:text-white">
            3e du championnat suisse en 2024
          </p>
          <p className="text-2xl text-[#222222] leading-normal tracking-tight lg:text-white">
            Un club inclusif, ouvert à tous, où le banc de touche n'existe pas.
          </p>
          <p className="text-2xl text-[#222222] leading-normal tracking-tight lg:text-white">
            Plus de 15 ans à faire vivre le baseball à Martigny, en Valais.
          </p>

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
            start={30}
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
