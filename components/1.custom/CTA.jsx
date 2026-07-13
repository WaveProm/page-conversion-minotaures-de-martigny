import { cva } from "class-variance-authority";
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
const ctaVariants = cva(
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
