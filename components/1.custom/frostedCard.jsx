import { cn } from "@/lib/utils";

const FrostedCard = ({ className, children }) => (
  <div
    className={cn(
      "flex w-fit col-span-12 gap-xs py-s px-m my-1 rounded-xl border border-white/20 bg-black/30 backdrop-blur-sm backdrop-saturate-[1.25]",
      className,
    )}
  >
    {children}
  </div>
);

export default FrostedCard;
