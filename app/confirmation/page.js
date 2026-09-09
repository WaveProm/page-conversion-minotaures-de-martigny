import Image from "next/image";
import { Marquee } from "@/components/1.custom/marquee/marquee";
import { VenitianReveal } from "@/components/1.custom/venitianReveal/venitianReveal";
import { MARQUEE_LOGOS } from "@/config/marquee";

export const metadata = {
  title: "Réservation confirmée",
  robots: { index: false },
};

const SOCIALS = [
  {
    href: "https://www.instagram.com/martigny_baseball",
    src: "/instagram.svg",
    label: "Instagram des Minotaures de Martigny",
  },
  {
    href: "https://www.facebook.com/martignyminotaures/",
    src: "/facebook.svg",
    label: "Facebook des Minotaures de Martigny",
  },
  {
    href: "https://www.linkedin.com/company/baseball-valais",
    src: "/LinkedIn_icon.svg",
    label: "LinkedIn des Minotaures de Martigny",
  },
];

export default function ConfirmationPage() {
  return (
    <main className="dark relative flex min-h-svh flex-col justify-end bg-[#111] text-white">
      {}
      <Image
        src="/hero/logotype-minotaures.png"
        alt=""
        width={1152}
        height={1366}
        loading="eager"
        sizes="(min-width: 48rem) 162px, 81px"
        draggable={false}
        className="absolute top-0 right-0 h-24 md:h-48 w-auto m-3 md:mr-12 md:mt-6"
      />
      {}
      <div className="absolute inset-x-0 top-0">
        <div className="mx-auto w-full max-w-content px-page">
          <img
            src="/kanton-valais.svg"
            alt="Armoiries du Valais"
            draggable={false}
            className="mt-2 h-20 md:h-32 w-auto"
          />
        </div>
      </div>

      <div className="mx-auto w-full max-w-content px-page py-2xl">
        <h1 className="font-(family-name:--font-basement) uppercase tracking-tight font-medium leading-none text-[11vw] md:text-[6vw]">
          C'est un <span className="text-green-400">homerun</span> !
        </h1>

        <p className="mt-6 text-2xl font-semibold tracking-tighter">
          (Ta demande est bien arrivée)
        </p>

        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl md:text-2xl tracking-tight">
          <span>
            T'as presque terminé ton inscription… Suis-nous simplement sur les
            réseaux :
          </span>
          {SOCIALS.map(({ href, src, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="transition-opacity hover:opacity-60"
            >
              <img src={src} alt="" draggable={false} className="size-8" />
            </a>
          ))}
        </p>

        <p className="mt-10 text-2xl font-medium tracking-tighter">
          <span className="text-green-400">On te contacte vite !</span>
          <br />
          On a hâte de te voir sur le terrain.
        </p>

        <p className="mt-3 text-lg md:text-xl leading-normal tracking-tight text-white/60">
          Pour toute question : écris-nous à{" "}
          <a
            href="mailto:president@minotaures.ch"
            className="text-white transition-colors hover:text-white/40"
          >
            president@minotaures.ch
          </a>
        </p>

        {}
        <Marquee className="mt-12 w-full shrink-0 py-l" duration={"40s"}>
          {MARQUEE_LOGOS.map((logo) => (
            <img
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              className="h-14 w-auto"
            />
          ))}
        </Marquee>
      </div>

      <VenitianReveal />
    </main>
  );
}
