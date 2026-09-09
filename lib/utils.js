import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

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
