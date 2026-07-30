"use client";

import { useRef } from "react";
import { useScrollFill } from "@/lib/animations/useScrollProgress";

// Frise — la ligne est un degrade blanc -> rouge fonce -> #ff0000, DESSINEE
// du haut vers le bas par le scroll : un mask pilote par --p (0->1) revele le trait
// avec une pointe estompee. Les deux extremites fondent sur la meme longueur
// (TIP_FADE_PX) et deux points fixes marquent le debut et la fin de la frise.
// --p est enregistree via @property (globals.css), sinon le mask ne se repeint
// pas quand elle change. Les annees franchies par le trait plein recoivent
// data-reached (pose par le hook) et se colorent en rouge.
// Longueur des fondus aux deux bouts du trait : naissance en haut (background)
// et pointe mobile en bas (mask). Partagee avec le hook : le trait plein s'arrete
// a TIP_FADE_PX de la pointe, et une annee ne s'allume qu'au passage du plein.

const TIMELINE = [
  {
    year: "2008",
    text: "Tout commence avec un groupe de passionnés du baseball et le soutien de la ville",
  },
  {
    year: "2009",
    text: "Le club trouve sa maison au Stade d'Octodure et dispute son premier championnat officiel",
  },
  { year: "2015", text: "Le club est promu en première ligue B" },
  {
    year: "2016",
    text: "Création du mouvement junior suite au passage en ligue B",
  },
  { year: "2023", text: "🏆 Les Minotaures sont sacrés champions romands" },
  {
    year: "2024",
    text: (
      <>
        🏆 Les Minotaures sont 3
        <span className="align-super text-[0.6em]">èmes</span> du championnat
        suisse de 1<span className="align-super text-[0.6em]">ère</span> ligue
      </>
    ),
  },
  {
    year: "Aujourd'hui",
    text: "L'histoire continue, écrite par une trentaine de joueurs unis par un sport exceptionnel",
  },
];

const TIP_FADE_PX = 64;

export const ClubTimeline = () => {
  const ref = useRef(null);
  useScrollFill(ref, TIP_FADE_PX);

  return (
    <div
      ref={ref}
      style={{ "--p": 0 }}
      className="relative mt-s col-span-full lg:col-span-2 lg:col-start-2 lg:mt-0"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-px"
        style={{
          background: `linear-gradient(to bottom, #8f222b ${TIP_FADE_PX}px, #ff0000)`,
          maskImage: `linear-gradient(to bottom, black calc(var(--p) * 100% - ${TIP_FADE_PX}px), transparent calc(var(--p) * 100%))`,
        }}
      />

      <ol className="list-none pl-0">
        {TIMELINE.map((item, i) => (
          <li
            key={item.year}
            className={`relative pl-8 ${i < TIMELINE.length - 1 ? "pb-xl" : ""}`}
          >
            <p
              data-fill-item
              className="text-[26px] tracking-tighter leading-none font-semibold text-[#111111]/10 data-reached:text-[#ff0000]"
              style={{ transition: "color 150ms ease" }}
            >
              {item.year}
            </p>
            <p className="mt-xs text-[22px] leading-normal tracking-tight text-[#111111]">
              {item.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};
