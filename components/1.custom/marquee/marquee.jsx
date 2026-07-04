import { cn } from "@/lib/utils";
import { MarqueeTrack } from "./marqueeTrack";

const maskImage =
  "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)";

export const Marquee = ({
  children,
  duration,
  gap = "var(--space-xl)",
  direction = "left",
  fade = true,
  className,
}) => {
  return (
    <div
      className={cn("overflow-x-hidden", className)}
      style={fade ? { maskImage, WebkitMaskImage: maskImage } : undefined}
    >
      <MarqueeTrack duration={duration} gap={gap} direction={direction}>
        {children}
      </MarqueeTrack>
    </div>
  );
};
