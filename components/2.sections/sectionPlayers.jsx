import { CTA, CTAIcon } from "@/components/1.custom/CTA";
import Image from "next/image";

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
          {PLAYER_PHOTOS.map((src, i) => {
            return (
              <Image
                key={src}
                src={src}
                alt="Joueur des Minotaures de Martigny"
                width={3000}
                height={4500}
                sizes="(max-width: 768px) 100vw, 30vw"
                loading="lazy"
                className="relative aspect-photo h-[70vh] w-auto shrink-0"
              />
            );
          })}
        </div>
      </section>
    </>
  );
};
