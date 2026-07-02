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
          <p className="mt-s text-body text-ink-2">
            Votre enfant découvre un sport qui a tout : le mouvement, la
            stratégie et l'esprit d'équipe. Il n'a jamais touché une batte ?
            <br />
            <br />
            Justement : ses 2 premiers entraînements sont offerts, matériel
            compris. Très vite, il progresse et se fait des copains. Et s'il le
            veut, il défendra même les couleurs des Minotaures en compétition.
          </p>
        </div>

        {/* Intro Adultes — moitié droite, calée sur la carte Adultes */}
        <div className="col-span-12 lg:col-span-6">
          <h3 className="text-h3 text-ink-1">Adultes</h3>
          <p className="mt-s text-body text-ink-2">
            Envie de jouer pour de vrai ?
            <br />
            <br />
            Les Minotaures évoluent en 1ère ligue du Championnat Suisse. C'est
            compétitif, et c'est tout l'intérêt. Mais les débutants sont les
            bienvenus : commencez où vous en êtes, montez aussi haut que votre
            jeu vous porte.
          </p>
        </div>

        <CTA className="bg-red-500 col-span-12 text-white text-[17px] py-2 rounded-xl border border-white/10 shadow-lg">
          Je réserve mes essais offerts
          <CTAIcon src="/chevron-dots.svg" />
        </CTA>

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
