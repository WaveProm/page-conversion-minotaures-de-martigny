import ScheduleTable from "@/components/1.custom/scheduleTable";
import { CTA, CTAIcon } from "@/components/1.custom/CTA";
import { SCHEDULE } from "@/config/schedule";

// 2 tableaux verticaux : un Juniors, un Adultes. Chacun empile ses 2 saisons.
// Donnees dans config/schedule ; lien Google Maps seulement (Apple Plans retire).

// Rangees du subgrid = 3 par saison (titre, jours, lieux) + 1 si note.
const tableRows = (t) => t.seasons.length * 3 + (t.note ? 1 : 0);

export const SectionSchedule = () => {
  const rows = Math.max(...SCHEDULE.map(tableRows));
  return (
    <section className="min-h-screen bg-surface-1">
      <div className="mx-auto grid max-w-content grid-cols-12 gap-x-gutter gap-y-m px-page py-2xl">
        <h2 className="col-span-12 text-h2 text-ink-1">
          Des entraînements pour tous
        </h2>

        <div className="col-span-12 lg:col-span-6">
          <h3 className="text-h3 text-ink-1">Juniors de 9 à 15 ans</h3>
        </div>

        {/* Intro Adultes — moitié droite, calée sur la carte Adultes */}
        <div className="col-span-12 lg:col-span-6">
          <h3 className="text-h3 text-ink-1">Adultes</h3>
        </div>

        {/* Cartes — même découpe 50/50 et même gouttière que les blocs ci-dessus
            → mêmes arêtes. subgrid interne : chaque ligne des 2 cartes alignée. */}
        <div
          style={{ "--rows": rows }}
          className="col-span-12 grid grid-cols-1 gap-xs lg:grid-cols-2 lg:grid-rows-[repeat(var(--rows),auto)] lg:gap-x-gutter lg:gap-y-s"
        >
          {SCHEDULE.map((category) => (
            <ScheduleTable
              key={category.category}
              config={category}
              className="max-w-none"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
