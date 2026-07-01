import { Children, cloneElement } from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Ombre "fenetre macOS" (Tahoe) a apposer sur n'importe quelle carte.
// Responsabilite unique : l'ombre. La forme (rayon, fond, taille) reste au consommateur.
// asChild fusionne l'ombre sur l'element fourni (div, form, article...) en natif
// (cloneElement) : recopier une className ne justifie aucune dependance. Chaque variante
// = un lisere blanc en inset + une ambiante ; light sur fond clair, dark sur fond sombre.
const windowBorder = cva("", {
  variants: {
    variant: {
      light:
        "shadow-[inset_0_1px_0_#fff,0_0_0_0.5px_rgb(0_0_0_/_0.04),0_2px_4px_rgb(0_0_0_/_0.05),0_8px_24px_rgb(0_0_0_/_0.08)]",
      dark: "shadow-[inset_0_1px_0_rgb(255_255_255_/_0.08),0_0_0_0.5px_rgb(255_255_255_/_0.06),0_2px_4px_rgb(0_0_0_/_0.3),0_12px_32px_rgb(0_0_0_/_0.45)]",
    },
  },
  defaultVariants: { variant: "light" },
});

export const WindowBorder = ({
  variant,
  asChild = false,
  className,
  children,
  ...props
}) => {
  const classes = cn(windowBorder({ variant }), className);

  // asChild : fusionne l'ombre sur l'unique enfant fourni. Children.only echoue tot
  // si l'usage est invalide (zero ou plusieurs enfants).
  if (asChild) {
    const child = Children.only(children);
    return cloneElement(child, {
      ...props,
      className: cn(child.props.className, classes),
    });
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default WindowBorder;
