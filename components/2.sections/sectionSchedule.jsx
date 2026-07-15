import { CTAGroup } from "@/components/1.custom/CTA";
import ArrowUpRight from "../icon/arrow-up-right";

export default function SectionSchedule2() {
  return (
    <section className="flex min-h-screen flex-col px-6 lg:px-64 bg-white">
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
            <span className="font-medium">Stade d'Octodure</span>, Rue du Levant
            97
            <ArrowUpRight className="ml-1 mb-0.5 inline size-4 align-center" />
          </p>
        </div>
        <div className="w-full border-t border-b border-black/15 flex flex-col lg:flex-row lg:justify-between">
          <p className="font-medium">Novembre à Février</p>
          <p className="text-lg md:text-[20px] md:text-right">
            Mardi : <span className="font-medium">Fitness CBM</span>, Rue du
            Châble-Bet 22
            <ArrowUpRight className="ml-1 mb-0.5 inline size-4 align-center" />
            <br />
            Jeudi :{" "}
            <span className="font-medium">École de Culture Générale</span>, Rue
            des Bonnes-Luites 8{" "}
            <ArrowUpRight className="ml-1 mb-0.5 inline size-4 align-center" />
          </p>
        </div>

        <small className="text-[14px] my-4 text-red-500">
          *Juniors : pas d'entraînements durant les congés scolaires
        </small>

        <CTAGroup variant="light" className="mt-l" />
      </div>

      <div className="flex-1"></div>
    </section>
  );
}
