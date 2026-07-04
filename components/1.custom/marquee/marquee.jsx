import { cn } from "@/lib/utils";
import { MarqueeTrack } from "./marqueeTrack";

const config = {
  gap: "var(--space-xl)",
  duration: "40s",
  direction: "left",
  fade: true,
};

const fadeMask =
  "[mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]";

export const Marquee = ({ children, className, ...options }) => {
  const { gap, duration, direction, fade } = { ...config, ...options };

  return (
    <div className={cn("overflow-x-hidden", fade && fadeMask, className)}>
      <MarqueeTrack gap={gap} duration={duration} direction={direction}>
        {children}
      </MarqueeTrack>
    </div>
  );
};
