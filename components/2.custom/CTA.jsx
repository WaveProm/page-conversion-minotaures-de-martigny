import { cn } from "@/lib/utils";

export const CTAWrap = ({ children, className }) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-xs sm:flex-row sm:items-center col-span-12",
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

export const CTA = ({
  children,
  className,
  type = "button",
  disabled = false,
  ...buttonProps
}) => {
  return (
    <button
      className={cn(
        "group inline-flex gap-xs items-center text-sm px-m py-1.5 border border-white/20 rounded-lg  backdrop-blur-xs [transition:background-color_var(--duration-100)_ease,translate_var(--duration-100)_var(--ease-out-quad),scale_var(--duration-100)_var(--ease-out-quad)] active:translate-y-px active:scale-(--scale-press) w-fit",
        className,
      )}
      {...buttonProps}
    >
      {children}
    </button>
  );
};

export default { CTA, CTAIcon, CTAWrap };
