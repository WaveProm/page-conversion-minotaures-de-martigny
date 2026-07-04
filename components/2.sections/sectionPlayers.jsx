"use client";

import { useEffect, useRef, useState } from "react";
import { CTA, CTAIcon } from "@/components/1.custom/CTA";
import { PLAYER_BLUR } from "@/lib/playerBlur";
import Image from "next/image";

const useNearViewport = (ref, { rootMargin = "0px 200%" } = {}) => {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect(); // chargée une fois = plus besoin d'observer
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, near, rootMargin]);
  return near;
};

// Une carte : le cadre réserve la largeur (ratio 2:3 × hauteur) même image absente ; l'Image
// n'est montée qu'à l'approche. Placeholder gris (pas noir) le temps résiduel d'un flick rapide.
const PlayerCard = ({ src, blur }) => {
  const ref = useRef(null);
  const near = useNearViewport(ref);
  return (
    <div
      ref={ref}
      className="relative aspect-photo h-[70vh] shrink-0 overflow-hidden"
    >
      {near && (
        <Image
          src={src}
          alt="Joueur des Minotaures de Martigny"
          fill
          sizes="30vw" // manque le range
          placeholder="blur"
          blurDataURL={blur}
          className="object-cover saturate-[1.2]"
        />
      )}
    </div>
  );
};

export const SectionPlayers = () => {
  const PHOTO_COUNT = 25;
  const PLAYER_PHOTOS = Array.from(
    { length: PHOTO_COUNT },
    (_, i) => `/player/160403-BASEBALL-${i + 1}.jpg`,
  );
  return (
    <>
      <section className="dark relative w-full overflow-hidden bg-black pt-2xl">
        <div className="mx-auto max-w-content px-page text-center mb-20">
          <h2
            style={{
              backgroundImage:
                "radial-gradient(200% 180% at 100% 0%, #ff0000, color-mix(in oklab, #000000, black 50%) 80%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              filter: "saturate(150%) brightness(125%)",
            }}
            className="text-h1 lg:text-[80px] lg:font-normal tracking-[-0.04em]"
          >
            Rejoignez ceux qui visent loin
          </h2>

          <h2 className="text-h2 md:text-[2.75em] tracking-[-0.02em] text-white">
            <span
              style={{
                backgroundImage:
                  "radial-gradient(250% 180% at 100% 0%, #fff 0%, #f4cb52 30%, #d29a1e 60%, #fabd05 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                filter: "saturate(150%) brightness(105%)",
              }}
            >
              Champions
            </span>{" "}
            Romands 2023
          </h2>
          <h2 className="text-white text-[1.1em] md:text-[1.5em]">
            3e du Championnat Suisse 2024
          </h2>

          <CTA className={"text-white mt-m mb-xs border-white/25 text-[16px]"}>
            Je veux commencer
            <CTAIcon src="/chevron-dots.svg" />
          </CTA>
        </div>

        <div className="flex flex-row mt-l overflow-x-auto overflow-y-hidden overscroll-x-none scrollbar-none [&::-webkit-scrollbar]:hidden">
          {PLAYER_PHOTOS.map((src, i) => (
            <PlayerCard key={src} src={src} blur={PLAYER_BLUR[i]} />
          ))}
        </div>

        {/* Crédit photographe : superposé, angle bas-gauche. mix-blend-exclusion → reste
            lisible par-dessus n'importe quel visuel (inverse la couleur du fond), sans masque. */}
        <span className="pointer-events-none absolute bottom-4 left-4 z-10 text-cap font-medium text-white mix-blend-overlay">
          @THOMASMASOTTI
        </span>
      </section>
    </>
  );
};
