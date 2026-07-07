import { cn } from "@/lib/utils";
import ArrowUpRight from "@/components/icon/arrow-up-right";
import { WindowBorder } from "./windowBorder";

// Tableau d'horaires — un tableau = une categorie + ses saisons empilees.
// `seasons` : [{ name, days, adresses }]. La categorie n'apparait que sur la 1re
// saison (a droite du nom de saison).
// `days` : 2 colonnes (Mardi | Jeudi). `adresses` : une par colonne (source :
// config/adresses) ; s'il y en a moins, la cellule restante reste vide.
// Lien Google Maps sous chaque lieu (1 lieu = 1 lien). `note` optionnelle.

// Le nom reste en titre ; seule l'adresse (rue + ville) est le lien Maps. Couleur --link.
const Adresse = ({ adresse }) => (
  <div className="flex flex-col gap-1">
    <p className="text-body font-medium text-ink-2">{adresse.name}</p>
    <a
      href={adresse.maps}
      target="_blank"
      rel="noreferrer noopener"
      className="block w-fit text-[0.9rem] text-link"
    >
      {adresse.street}
      <br />
      {adresse.city}
      <ArrowUpRight className="ml-1 inline size-3 align-center" />
    </a>
  </div>
);

const ScheduleTable = ({ config, className }) => {
  const { category, seasons, note } = config;
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-140 flex-col gap-xl rounded-xl px-l py-l lg:grid lg:row-span-full lg:grid-rows-subgrid border border-black/10",
        className,
      )}
    >
      {seasons.map((season, si) => (
        <div
          key={si}
          className={cn(
            "flex flex-col gap-s [&>div]:grid [&>div]:grid-cols-1 [&>div]:gap-s lg:grid lg:row-span-3 lg:grid-rows-subgrid lg:[&>div]:grid-cols-2",
            si > 0 && "lg:mt-l",
          )}
        >
          <div className="[&>h3]:text-[22px] [&>h3]:text-sub">
            <h3>{season.name}</h3>
            {si === 0 && <h3 className="text-red-500">{category}</h3>}
          </div>

          <div>
            {season.days.map((d, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 [&>p]:text-body [&>p]:text-ink-2"
              >
                <p className="font-medium">{d.day}</p>
                <p>{d.time}</p>
                {d.teams && <p>{d.teams}</p>}
              </div>
            ))}
          </div>

          <div>
            {season.adresses.map((adresse, k) => (
              <Adresse key={k} adresse={adresse} />
            ))}
          </div>
        </div>
      ))}

      {note && <small className="text-cap text-red-400">{note}</small>}
    </div>
  );
};

export default ScheduleTable;
