import Image from "next/image";
import { cn } from "@/lib/utils";

// Diaporama plein cadre du hero. Server Component pur (zéro JS envoyé).
// Fond croisé 100 % CSS. Chaque visuel passe par next/image (fill) : Next fabrique
// l'AVIF/WebP + les tailles responsive à partir du JPG source. Tous preload (hero =
// premier écran) ; la slide 1 est l'élément LCP et garde la priorité haute.

const CYCLE = 12; // secondes — durée d'un tour complet (cinématique, hors plafond motion2)
const FADE = 0.5; // secondes — durée du fondu croisé entre deux visuels

// Un visuel = une donnée. `position` = cadrage responsive du sujet (object-position)
// par palier : { base, sm, md, lg }. base = mobile ; un palier omis hérite du précédent.
// L'ORDRE porte le reste : 1er = LCP, décalage du fondu = index.
const SLIDES = [
  {
    src: "/hero/minotaures-player-4.jpg",
    alt: "",
    position: { base: "right", md: "center" },
  },
  {
    src: "/hero/minotaures-equipe-1.jpg",
    alt: "",
    position: { base: "center" },
  },
  {
    src: "/hero/minotaures-equipe-2.jpg",
    alt: "",
    position: { base: "center" },
  },
  {
    src: "/hero/champions-romands.jpg",
    alt: "",
    position: { base: "center" },
  },
];

// Cadrage responsive → variables CSS lues par .hero-slide (globals.css). On n'émet que
// les paliers définis ; la cascade de fallback côté CSS (mobile-first) gère les manquants.
const OP_VAR = { base: "--op", sm: "--op-sm", md: "--op-md", lg: "--op-lg" };
const positionVars = (position) =>
  Object.fromEntries(
    Object.entries(position).map(([bp, value]) => [OP_VAR[bp], value]),
  );

// Les points-clés du fondu dépendent du NOMBRE de slides (fenêtre visible = 1/N du
// cycle). On génère le @keyframes depuis la config : impossible de désynchroniser le
// timing en changeant SLIDES.
const fadeKeyframes = (count, cycle, fade) => {
  const slot = cycle / count;
  const at = (t) => +((t / cycle) * 100).toFixed(3);
  return `@keyframes hero-slide-fade{0%{opacity:0}${at(fade)}%{opacity:1}${at(slot)}%{opacity:1}${at(slot + fade)}%{opacity:0}100%{opacity:0}}`;
};

export const HeroSlideshow = () => {
  const slot = CYCLE / SLIDES.length;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ "--hero-cycle": `${CYCLE}s` }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: fadeKeyframes(SLIDES.length, CYCLE, FADE),
        }}
      />

      {SLIDES.map((slide, i) => {
        const lcp = i === 0;
        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="100vw"
            quality={100}
            preload
            decoding="async"
            fetchPriority={lcp ? "high" : "low"}
            className={cn("hero-slide object-cover", lcp && "hero-slide--lcp")}
            style={{
              animationDelay: `${(i * slot - FADE).toFixed(3)}s`,
              ...positionVars(slide.position),
            }}
          />
        );
      })}
    </div>
  );
};

export default HeroSlideshow;
