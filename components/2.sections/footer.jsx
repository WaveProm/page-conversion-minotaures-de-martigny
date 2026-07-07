import { ADRESSES } from "@/config/adresses";
import ArrowUpRight from "@/components/icon/arrow-up-right";

// Footer dans la meme grille que les sections : max-w-content + grid-cols-3.
// Colonnes empilees sur mobile (col-span-full), cote a cote sur desktop.
export const Footer = () => {
  return (
    <footer className="dark w-full border-t border-white/5 bg-[#111111]">
      <div className="w-full max-w-content px-page mx-auto py-2xl">
        <div className="grid grid-cols-3 gap-x-gutter-wide gap-y-xl">
          <ul className="col-span-full flex flex-col gap-y-xs text-[20px] text-white lg:col-span-1">
            <li className="font-medium">Les Minotaures de Martigny</li>
            <li>
              <a
                href="tel:+41786576160"
                className="transition-colors hover:text-white/40"
              >
                41 78 657 61 60
              </a>
            </li>
            <li>
              <a
                href="mailto:president@minotaures.ch"
                className="transition-colors hover:text-white/40"
              >
                president@minotaures.ch
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/martigny_baseball"
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-white/40"
              >
                @martigny_baseball
              </a>
            </li>
          </ul>

          <ul className="col-span-full flex flex-col gap-y-xs text-body text-ink-2 lg:col-span-1 lg:col-start-2">
            {Object.values(ADRESSES).map((adresse) => (
              <li key={adresse.name}>
                <span className="text-ink-1">{adresse.name}</span>
                <br />

                <a
                  href={adresse.maps}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#555]"
                >
                  {adresse.street}, {adresse.postalCode} {adresse.city}
                  <ArrowUpRight className="ml-1 inline size-3 align-center" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-2xl flex flex-col gap-y-xs text-white/50 lg:flex-row lg:gap-x-8">
          <small>© 2026 Martigny District Baseball</small>
        </div>
      </div>
    </footer>
  );
};
