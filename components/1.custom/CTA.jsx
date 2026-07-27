import { cva } from "class-variance-authority";
import { InscriptionTrigger } from "@/components/1.custom/inscription/inscriptionTrigger";
import { cn } from "@/lib/utils";

export const CTAWrap = ({ children, className }) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-xs md:flex-row md:items-center",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const CTAIcon = ({ src = "", className }) => {
  return (
    <img
      src={src} // SVG only
      alt=""
      draggable={false}
      className={cn(
        "h-4 inline transition-transform duration-100 ease-[ease] group-hover:translate-x-0.5 group-hover:scale-[1.03]",
        className,
      )}
    />
  );
};

// Always tailwind-merge on this component (override)
export const ctaVariants = cva(
  "group max-h-fit max-w-fit w-fit inline-flex gap-xs items-center text-sm px-m py-1.5 rounded-lg [transition:background-color_var(--duration-100)_ease,translate_var(--duration-100)_var(--ease-out-quad),scale_var(--duration-100)_var(--ease-out-quad)] active:translate-y-px active:scale-(--scale-press)",
  {
    variants: {
      variant: {
        primary: "bg-[#ff0000] text-white",
        secondary: "text-white bg-[#111111]",
        secondaryDark:
          "text-white border border-white/20 bg-transparent backdrop-blur-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export const CTA = ({
  children,
  className,
  variant,
  type = "button",
  disabled = false,
  ...buttonProps
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(ctaVariants({ variant }), className)}
      {...buttonProps}
    >
      {children}
    </button>
  );
};

// Teinte des bordures et du texte secondaire selon le fond de la section.
// Seule variable entre les deux variantes : le reste est identique.
const ctaGroupStyles = {
  light: { border: "border-white/20", secondaryText: "text-white" },
  dark: { border: "border-white/20", secondaryText: "text-white" },
};

// Groupe CTA complet, pret a poser sous un bloc de copy : carte transparente qui
// empile un CTA primaire (ouvre le pop-up d'inscription) et un secondaire (numero).
// `variant` "light" (fond clair) ou "dark" (fond sombre) ; `className` porte le
// placement (marge). Empiles pleine largeur sur mobile, cote a cote a partir de md.
export const CTAGroup = ({ variant = "light", className }) => {
  const styles = ctaGroupStyles[variant];
  const buttonBase =
    "w-full max-w-none justify-center border font-medium md:w-fit md:max-w-fit";
  return (
    <div
      className={cn(
        "flex w-full flex-col rounded-xl border px-2 py-2 bg-black md:w-fit",
        styles.border,
        className,
      )}
    >
      <CTAWrap className="my-0 py-0">
        <InscriptionTrigger
          className={cn(buttonBase, styles.border, "bg-[#ff0000] text-white")}
        >
          Je réserve mes essais offerts
          <CTAIcon src="/chevron-dots.svg" />
        </InscriptionTrigger>
        <a
          href="mailto:president@minotaures.ch"
          className={cn(
            ctaVariants(),
            buttonBase,
            styles.border,
            "bg-transparent",
            styles.secondaryText,
          )}
        >
          En savoir plus : president@minotaures.ch
          <CTAIcon src="/chevron-dots.svg" />
        </a>
      </CTAWrap>
    </div>
  );
};
