import { AgencyCredit } from "@/components/1.custom/agencyCredit";

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="dark w-full border-t border-white/15 bg-black"
    >
      <div className="w-full max-w-content px-page mx-auto py-4">
        {/* Meme maille que la section du dessus (grid-cols-3 + gutter-wide) :
            l'adresse tombe ainsi exactement sur la colonne centrale, sous le
            copy des sponsors. En dessous de lg la liste s'empile. */}
        <ul className="flex flex-col text-base text-white lg:grid lg:grid-cols-3 lg:gap-x-gutter-wide">
          <li className="font-medium">Les Minotaures de Martigny</li>
          <li>
            <a
              href="mailto:president@minotaures.ch"
              className="transition-colors hover:text-white/40"
            >
              president@minotaures.ch
            </a>
          </li>
          {/* Icones calees a droite en desktop, comme avant la grille. Empilees,
              elles prennent 8px au-dessus et en dessous pour respirer. */}
          <li className="my-2 flex items-center gap-3 lg:my-0 lg:justify-self-end">
            <a
              href="https://www.instagram.com/martigny_baseball"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram des Minotaures de Martigny"
              className="transition-opacity hover:opacity-60"
            >
              <img
                src="/instagram.svg"
                alt=""
                draggable={false}
                className="size-6"
              />
            </a>
            <a
              href="https://www.facebook.com/martignyminotaures/"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook des Minotaures de Martigny"
              className="transition-opacity hover:opacity-60"
            >
              <img
                src="/facebook.svg"
                alt=""
                draggable={false}
                className="size-6"
              />
            </a>
            <a
              href="https://www.linkedin.com/company/baseball-valais"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn des Minotaures de Martigny"
              className="transition-opacity hover:opacity-60"
            >
              <img
                src="/LinkedIn_icon.svg"
                alt=""
                draggable={false}
                className="size-6"
              />
            </a>
          </li>
        </ul>

        <small className="text-[#444]">© 2026 Martigny District Baseball</small>
      </div>

      {/* Bande de signature : le fond noir vient du <footer>, la teinte blanche
          est passee au composant. Le filet court sur toute la largeur, mais le
          contenu reprend le meme conteneur que le reste du footer — sinon les
          bords gauches se decalent au-dela de max-w-content. Le retrait bas de
          l'iPhone est porte ici, dernier bloc de la page. */}
      <div className="border-t border-white/15">
        <div className="w-full max-w-content px-page mx-auto pb-[env(safe-area-inset-bottom)]">
          <AgencyCredit className="text-white" />
        </div>
      </div>
    </footer>
  );
};
