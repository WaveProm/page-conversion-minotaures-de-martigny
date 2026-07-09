import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Espacements maison (definis dans globals.css via --spacing-*).
// On les declare ici pour que tailwind-merge sache que py-0 remplace py-s,
// gap-2 remplace gap-xs, etc. quand on override une classe depuis un composant.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [
        "xs",
        "s",
        "m",
        "l",
        "xl",
        "2xl",
        "page",
        "gutter",
        "gutter-wide",
      ],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
