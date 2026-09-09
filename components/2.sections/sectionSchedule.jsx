import { CTAGroup } from "@/components/1.custom/CTA";
import { googleMapsUrl } from "@/lib/maps";
import ArrowUpRight from "../icon/arrow-up-right";

// Adresse complete envoyee a Google Maps : le code postal et la ville levent
// toute ambiguite, meme si l'affichage reste court.
const MAPS_OCTODURE = "Stade d'Octodure, Rue du Levant 97, 1920 Martigny";
const MAPS_ECCG =
  "École de Culture Générale, Rue des Bonnes-Luites 8, 1920 Martigny";

export default function SectionSchedule2() {
  return (
    <section
      id="horaires-et-lieux"
      className="flex min-h-screen flex-col px-6 lg:px-64 bg-white"
    >
      <div className="flex flex-1 items-center">
        <h2 className="text-[48px] font-semibold leading-none tracking-tighter">
          Des entraînement pour tous
        </h2>
      </div>

      <div className="flex flex-col text-[24px]">
        <div className="w-full flex flex-row justify-between">
          <p className="font-medium text-[30px] text-[#ff0000]">Horaires</p>
        </div>
        <div className="w-full border-t border-black/15 flex flex-col lg:flex-row lg:justify-between">
          <p className="font-medium">Juniors de 9 à 15 ans</p>
          <p className="text-lg md:text-[20px]">18:00 – 19:30</p>
        </div>
        <div className="w-full border-t border-b border-black/15 flex flex-col lg:flex-row lg:justify-between">
          <p className="font-medium">Adultes</p>
          <p className="text-lg md:text-[20px]">19:30 – 21:00</p>
        </div>
        <div className="mt-12 w-full flex flex-row justify-between">
          <p className="font-medium text-[30px] text-[#ff0000]">Lieux</p>
        </div>
        <div className="w-full border-t border-black/15 flex flex-col lg:flex-row lg:justify-between">
          <p className="font-medium">Mars à Octobre</p>
          <p className="text-lg md:text-[20px]">
            <a
              href={googleMapsUrl(MAPS_OCTODURE)}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-blue-500"
            >
              <span className="font-medium">Stade d'Octodure</span>, Rue du
              Levant 97
              <ArrowUpRight className="ml-1 mb-0.5 inline size-4 align-center" />
            </a>
          </p>
        </div>
        <div className="w-full border-t border-b border-black/15 flex flex-col lg:flex-row lg:justify-between">
          <p className="font-medium">Novembre à Février</p>
          <p className="text-lg md:text-[20px] md:text-right">
            Mardi : <span className="font-medium text-[#ff0000]">à venir…</span>
            <br />
            Jeudi :{" "}
            <a
              href={googleMapsUrl(MAPS_ECCG)}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-blue-500"
            >
              <span className="font-medium">École de Culture Générale</span>,
              Rue des Bonnes-Luites 8{" "}
              <ArrowUpRight className="ml-1 mb-0.5 inline size-4 align-center" />
            </a>
          </p>
        </div>

        <small className="text-[14px] my-4 text-red-500">
          *Juniors : pas d'entraînements durant les congés scolaires
        </small>

        <CTAGroup variant="light" />
      </div>

      <div className="flex-1"></div>
    </section>
  );
}
