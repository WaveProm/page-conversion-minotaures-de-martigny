import ArrowUpRight from "@/components/icon/arrow-up-right";

// Footer du site — thème clair. Identité, contact, lieux, réseaux sociaux.
// NON affichés (à confirmer à la livraison) : Facebook (lien mort) et adresse
// postale (ancienne présidente démissionnaire). À ajouter une fois validés.
// Lien « Ouvrir Google Maps » dupliqué du schedule (markup, pas la config).
const VENUES = [
  {
    name: "Stade d’Octodure",
    address: "Rue du Levant 97, 1920 Martigny",
    maps: "https://www.google.com/maps/search/?api=1&query=Stade%20d%27Octodure%2C%20Rue%20du%20Levant%2097%2C%20Martigny",
  },
  {
    name: "Fitness CBM",
    address: "Rue du Châble-Bet 22, 1920 Martigny",
    maps: "https://www.google.com/maps/search/?api=1&query=Fitness%20CBM%2C%20Rue%20du%20Ch%C3%A2ble-Bet%2022%2C%20Martigny",
  },
  {
    name: "École de Culture Générale",
    address: "Rue des Bonnes-Luites 8, 1920 Martigny",
    maps: "https://www.google.com/maps/search/?api=1&query=%C3%89cole%20de%20Culture%20G%C3%A9n%C3%A9rale%2C%20Rue%20des%20Bonnes-Luites%208%2C%20Martigny",
  },
];

const LINK_ARROW = "ml-1 inline size-3.5 align-[-0.1em]";

export const Footer = () => {
  return (
    <footer className="flex flex-col justify-center min-h-screen bg-surface-2">
      <div className="mx-auto w-full max-w-content px-page">
        {/* Les 5 blocs dans UNE seule grille → espacement régulier et stable. */}
        <div className="grid grid-cols-1 gap-x-gutter-wide gap-y-2xl lg:grid-cols-3">
          {/* Identité — toute la largeur */}
          <div className="lg:col-span-3">
            <p className="text-h3 text-ink-1">Les Minotaures de Martigny</p>
            <p className="mt-s text-cap text-ink-3">
              Martigny District Baseball
              <br />
              Depuis 2008
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-cap text-ink-3">Contact</p>
            <ul className="mt-s flex flex-col gap-xs text-body text-ink-2">
              <li>
                <a
                  href="tel:+41786576160"
                  className="transition-colors hover:text-link"
                >
                  +41 78 657 61 60
                  <ArrowUpRight className={LINK_ARROW} />
                </a>
              </li>
              <li>
                <a
                  href="mailto:president@minotaures.ch"
                  className="transition-colors hover:text-link"
                >
                  president@minotaures.ch
                  <ArrowUpRight className={LINK_ARROW} />
                </a>
              </li>
            </ul>
          </div>

          {/* Lieux d'entraînement */}
          <div>
            <p className="text-cap text-ink-3">Lieux d’entraînement</p>
            <ul className="mt-s flex flex-col gap-m text-body text-ink-2">
              {VENUES.map((venue) => (
                <li key={venue.name}>
                  <span className="text-ink-1">{venue.name}</span>
                  <br />
                  {venue.address}
                  <a
                    href={venue.maps}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-xs flex w-fit items-center gap-0.5 text-xs text-link"
                  >
                    <img
                      src="/googlemaps.svg"
                      alt=""
                      aria-hidden
                      className="size-3.5 saturate-[1.25]"
                    />
                    Ouvrir Google Maps
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <p className="text-cap text-ink-3">Réseaux sociaux</p>
            <ul className="mt-s flex flex-col gap-xs text-body text-ink-2">
              <li>
                <a
                  href="https://www.instagram.com/martigny_baseball"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-link"
                >
                  <img
                    src="/instagram.svg"
                    alt=""
                    aria-hidden
                    className="size-4"
                  />
                  @martigny_baseball
                  <ArrowUpRight className={LINK_ARROW} />
                </a>
              </li>
            </ul>
          </div>

          {/* Mention légale — toute la largeur */}
          <p className="text-cap text-ink-3 lg:col-span-3 lg:col-start-1 lg:row-start-3">
            Les Minotaures de Martigny
            <br />
            Martigny District Baseball
            <br />© 2026
          </p>
          <p className="text-cap text-ink-3 lg:col-start-2 lg:row-start-3">
            Politique de confidentialité
            <ArrowUpRight className={LINK_ARROW} />
            <br />
            Mentions légales
            <ArrowUpRight className={LINK_ARROW} />
          </p>
        </div>
      </div>
    </footer>
  );
};
