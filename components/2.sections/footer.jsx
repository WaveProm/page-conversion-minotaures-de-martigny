import { ADRESSES } from "@/config/adresses";
import ArrowUpRight from "@/components/icon/arrow-up-right";

// Footer dans la meme grille que les sections : max-w-content + grid-cols-3.
// Colonnes empilees sur mobile (col-span-full), cote a cote sur desktop.
export const Footer = () => {
  return (
    <footer className="dark w-full border-t border-white/5 bg-black">
      {/* pb : bord a bord (viewport-fit=cover) => on garde le contenu au-dessus
          du home indicator. max() conserve le py-4 comme plancher. */}
      <div className="w-full max-w-content px-page mx-auto py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <ul className="col-span-full flex flex-col lg:flex-row justify-between text-base text-white lg:col-span-1">
          <li className="font-medium">Les Minotaures de Martigny</li>
          <li>
            <a
              href="tel:+41786576160"
              className="transition-colors hover:text-white/40"
            >
              078 657 61 60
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

        <small className="text-[#444]">© 2026 Martigny District Baseball</small>
      </div>
    </footer>
  );
};
