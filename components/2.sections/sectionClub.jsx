import Image from "next/image";
import { ClubTimeline } from "@/components/1.custom/clubTimeline";

export const SectionClub = () => {
  return (
    <section className="bg-white border-t">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-3 gap-x-gutter-wide">
          <h2 className="font-semibold text-[48px] tracking-tighter leading-none col-span-full text-[#111111] lg:col-span-1">
            L'histoire
          </h2>
          <ClubTimeline />
        </div>

        <Image
          src="/hero/champions-romands.jpg"
          alt="L'équipe des Minotaures de Martigny, sacrée championne romande en 2023"
          width={1080}
          height={675}
          loading="lazy"
          sizes="(min-width: 64rem) 1200px, 100vw"
          className="mt-2xl h-auto w-full"
        />

        <p className="my-s mx-xs text-cap text-ink-2">
          Les Minotaures de Martigny sacrés champions romands en 2023.
        </p>
      </div>
    </section>
  );
};
