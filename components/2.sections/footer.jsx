import { AgencyCredit } from "@/components/1.custom/agencyCredit";

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="dark w-full border-t border-white/15 bg-black"
    >
      <div className="w-full max-w-content px-page mx-auto py-4">
        {}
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
          {}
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

      {}
      <div className="border-t border-white/15">
        <div className="w-full max-w-content px-page mx-auto pb-[env(safe-area-inset-bottom)]">
          <AgencyCredit className="text-white" />
        </div>
      </div>
    </footer>
  );
};
