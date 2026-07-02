import { ADRESSES } from "@/config/adresses";

// Horaires d'entrainement — donnee stable partagee. Une categorie = ses saisons empilees ;
// chaque saison pointe vers une ou plusieurs ADRESSES (source unique des lieux).
export const SCHEDULE = [
  {
    category: "Juniors",
    seasons: [
      {
        name: "Mars à Octobre",
        days: [
          { day: "Mardi", time: "18:00 - 19:30", teams: "U12 / U15" },
          { day: "Jeudi", time: "18:00 - 19:30", teams: "U12 / U15" },
        ],
        adresses: [ADRESSES.octodure],
      },
      {
        name: "Novembre à Février",
        days: [
          { day: "Mardi", time: "18:00 - 19:30", teams: "U12 / U15" },
          { day: "Jeudi", time: "18:00 - 19:30", teams: "U12 / U15" },
        ],
        adresses: [ADRESSES.fitnessCbm, ADRESSES.ecoleCultureGenerale],
      },
    ],
    note: "*Pas d'entraînements durant les congés scolaires",
  },
  {
    category: "Adultes",
    seasons: [
      {
        name: "Mars à Octobre",
        days: [
          { day: "Mardi", time: "19:30 - 21:00" },
          { day: "Jeudi", time: "19:30 - 21:00" },
        ],
        adresses: [ADRESSES.octodure],
      },
      {
        name: "Novembre à Février",
        days: [
          { day: "Mardi", time: "19:30 - 21:00" },
          { day: "Jeudi", time: "19:30 - 21:00" },
        ],
        adresses: [ADRESSES.fitnessCbm, ADRESSES.ecoleCultureGenerale],
      },
    ],
  },
];
