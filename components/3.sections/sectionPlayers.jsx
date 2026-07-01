import { MediaStatic } from "@/components/2.custom/media";
import { CTA, CTAIcon } from "@/components/2.custom/CTA";
import { InView } from "@/components/2.custom/inView";
import { cn } from "@/lib/utils";

const PHOTO_COUNT = 25;

// Nombre de photos visibles d'emblée (4 + 1 de sécurité) : seules celles-là sont
// chargées en priorité et révélées en stagger ; le reste reste en lazy load.
const STAGGER_COUNT = 5;

const PLAYER_PHOTOS = Array.from(
  { length: PHOTO_COUNT },
  (_, i) => `/player/160403-BASEBALL-${i + 1}.jpg`,
);

export const SectionPlayers = () => {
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

        <InView className="mt-l overflow-x-auto overflow-y-hidden overscroll-x-none scrollbar-none [&::-webkit-scrollbar]:hidden">
          <div className="flex">
            {PLAYER_PHOTOS.map((src, i) => {
              const lead = i < STAGGER_COUNT;
              return (
                <div
                  key={src}
                  className={cn(
                    "relative aspect-photo h-[70vh] shrink-0",
                    lead && "player-reveal",
                  )}
                  style={lead ? { animationDelay: `${i * 80}ms` } : undefined}
                >
                  <MediaStatic
                    src={src}
                    alt="Joueur des Minotaures de Martigny"
                    fill
                    sizes="(max-width: 768px) 60vw, 40vw"
                    className={"saturate-[1.2]"}
                    priority={lead}
                  />
                </div>
              );
            })}
          </div>
        </InView>
      </section>
    </>
  );
};
