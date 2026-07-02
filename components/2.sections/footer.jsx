import ArrowUpRight from "@/components/icon/arrow-up-right";
import { ADRESSES } from "@/config/adresses";

// Footer du site — thème clair. Identité, contact, lieux, réseaux sociaux.
// NON affichés (à confirmer à la livraison) : Facebook (lien mort) et adresse
// postale (ancienne présidente démissionnaire). À ajouter une fois validés.
// Lieux : source unique config/adresses. Lien Google Maps dupliqué du schedule (markup).
const LINK_ARROW = "ml-1 inline size-2.5 size-3 align-center";

export const Footer = () => {
  return (
    <footer className="relative flex flex-col justify-center min-h-[calc(100vh-var(--spacing)*13)] lg:h-[calc(100vh-var(--spacing)*13)] overflow-hidden bg-surface-2">
      <img
        src="/martigny-baseball-icon-white.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-full w-auto max-w-none -translate-x-1/2 -translate-y-1/2 opacity-100"
      />
      <div className="relative mx-auto w-full max-w-content px-page">
        <div className="grid grid-cols-1 gap-x-gutter-wide gap-y-2xl lg:grid-cols-3">
          <div className="lg:col-span-3">
            <p className="text-h3 text-ink-1">Les Minotaures de Martigny</p>
            <p className="mt-s text-cap text-ink-3">
              Martigny District Baseball
              <br />
              Depuis 2008
            </p>
          </div>

          <div>
            <p className="text-cap text-ink-3 font-medium">Contact</p>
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

          <div>
            <p className="text-cap text-ink-3 font-medium">
              Lieux d’entraînement
            </p>
            <ul className="mt-s flex flex-col gap-m text-body text-ink-2">
              {Object.values(ADRESSES).map((adresse) => (
                <li key={adresse.name}>
                  <span className="text-ink-1">{adresse.name}</span>
                  <br />
                  {adresse.street}, {adresse.postalCode} {adresse.city}
                  <a
                    href={adresse.maps}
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

          <div>
            <p className="text-cap text-ink-3 font-medium">Réseaux sociaux</p>
            <ul className="mt-s flex flex-col gap-xs text-body text-ink-2">
              <li>
                <a
                  href="https://www.instagram.com/martigny_baseball"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center transition-colors hover:text-link"
                >
                  <img
                    src="/instagram.svg"
                    alt=""
                    aria-hidden
                    className="size-4 mr-1.5"
                  />
                  @martigny_baseball <ArrowUpRight className={LINK_ARROW} />
                </a>
              </li>
            </ul>
          </div>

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
