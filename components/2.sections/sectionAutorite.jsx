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
    <section className="relative overflow-clip bg-[#111] lg:flex lg:min-h-svh lg:flex-col lg:justify-end">
      <div className="relative z-10 mx-auto w-full max-w-content px-page py-2xl lg:max-w-none">
        <div className="flex flex-col">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none text-white mb-2">
            Champions <span className="text-[#ff0000]">romands</span>.
            {/* Coupe apres la 1re phrase, mobile seulement : display:none sur un
                <br> supprime le saut de ligne a partir de lg. */}
            <br className="lg:hidden" /> Et une vraie{" "}
            <span className="text-[#ff0000]">famille</span>.
          </h2>
          <p className="text-2xl text-white leading-none tracking-tight font-semibold mb-4">
            Un club où le banc de touche n'existe pas.
          </p>

          {/* Palmares — les lettrages sont des images de texte : l'alt porte le
              sens. Lettrages tres allonges (~12:1), donc brides en largeur pour
              ne pas deborder sur mobile ; le 15 se dimensionne en hauteur pour
              s'aligner avec le "+" et le "ans" qui l'encadrent. */}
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
