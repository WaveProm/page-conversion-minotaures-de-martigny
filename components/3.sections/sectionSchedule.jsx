import ScheduleTable from "@/components/2.custom/scheduleTable";
import { CTA, CTAIcon, CTAWrap } from "@/components/2.custom/CTA";

// 2 tableaux verticaux : un Juniors, un Adultes. Chacun empile ses 2 saisons.
// Lien Google Maps seulement (Apple Plans retiré).

const juniors = {
  category: "Juniors",
  seasons: [
    {
      name: "Mars à Octobre",
      days: [
        { day: "Mardi", time: "18:00 - 19:30", teams: "U12 / U15" },
        { day: "Jeudi", time: "18:00 - 19:30", teams: "U12 / U15" },
      ],
      addresses: [
        {
          name: "Stade d'Octodure",
          lines: ["Rue du Levant 97", "Martigny"],
          maps: "https://www.google.com/maps/search/?api=1&query=Stade%20d%27Octodure%2C%20Rue%20du%20Levant%2097%2C%20Martigny",
        },
      ],
    },
    {
      name: "Novembre à Février",
      days: [
        { day: "Mardi", time: "18:00 - 19:30", teams: "U12 / U15" },
        { day: "Jeudi", time: "18:00 - 19:30", teams: "U12 / U15" },
      ],
      addresses: [
        {
          name: "Fitness CBM",
          lines: ["Rue du Châble-Bet 22", "Martigny"],
          maps: "https://www.google.com/maps/search/?api=1&query=Fitness%20CBM%2C%20Rue%20du%20Ch%C3%A2ble-Bet%2022%2C%20Martigny",
        },
        {
          name: "École de Culture Générale",
          lines: ["Rue des Bonnes-Luites 8", "Martigny"],
          maps: "https://www.google.com/maps/search/?api=1&query=%C3%89cole%20de%20Culture%20G%C3%A9n%C3%A9rale%2C%20Rue%20des%20Bonnes-Luites%208%2C%20Martigny",
        },
      ],
    },
  ],
  note: "*Pas d'entraînements durant les congés scolaires",
};

const adultes = {
  category: "Adultes",
  seasons: [
    {
      name: "Mars à Octobre",
      days: [
        { day: "Mardi", time: "19:30 - 21:00" },
        { day: "Jeudi", time: "19:30 - 21:00" },
      ],
      addresses: [
        {
          name: "Stade d'Octodure",
          lines: ["Rue du Levant 97", "Martigny"],
          maps: "https://www.google.com/maps/search/?api=1&query=Stade%20d%27Octodure%2C%20Rue%20du%20Levant%2097%2C%20Martigny",
        },
      ],
    },
    {
      name: "Novembre à Février",
      days: [
        { day: "Mardi", time: "19:30 - 21:00" },
        { day: "Jeudi", time: "19:30 - 21:00" },
      ],
      addresses: [
        {
          name: "Fitness CBM",
          lines: ["Rue du Châble-Bet 22", "Martigny"],
          maps: "https://www.google.com/maps/search/?api=1&query=Fitness%20CBM%2C%20Rue%20du%20Ch%C3%A2ble-Bet%2022%2C%20Martigny",
        },
        {
          name: "École de Culture Générale",
          lines: ["Rue des Bonnes-Luites 8", "Martigny"],
          maps: "https://www.google.com/maps/search/?api=1&query=%C3%89cole%20de%20Culture%20G%C3%A9n%C3%A9rale%2C%20Rue%20des%20Bonnes-Luites%208%2C%20Martigny",
        },
      ],
    },
  ],
};

// Rangées du subgrid = 3 par saison (titre, jours, adresse) + 1 si note.
const tableRows = (t) => t.seasons.length * 3 + (t.note ? 1 : 0);

const SectionSchedule = () => {
  const rows = Math.max(tableRows(juniors), tableRows(adultes));
  return (
    <section className="min-h-screen bg-surface-1">
      <div className="mx-auto grid max-w-content grid-cols-12 gap-x-gutter gap-y-m px-page py-2xl">
        {/* Placer titre "les entraînements" (h2, passer les h2 actuels en h3) */}

        <div className="col-span-12 lg:col-span-6">
          <h2 className="text-h2 text-ink-1">Juniors de 9 à 15 ans</h2>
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
          <h2 className="text-h2 text-ink-1">Adultes</h2>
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
          <ScheduleTable config={juniors} className="max-w-none" />
          <ScheduleTable config={adultes} className="max-w-none" />
        </div>
      </div>
    </section>
  );
};

export default SectionSchedule;
