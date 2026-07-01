import Image from "next/image";
import { cn } from "@/lib/utils";

const RATIO = {
  square: "aspect-square",
  portrait: "aspect-portrait",
  vertical: "aspect-vertical",
  wide: "aspect-wide",
};

export const MediaVideo = ({ src, ratio = "wide", className }) => (
  <div className={cn("relative overflow-hidden", RATIO[ratio], className)}>
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className="h-full w-full object-cover"
    />
  </div>
);

export const MediaStatic = ({
  src,
  alt = "",
  ratio = "wide",
  fill = false,
  objectPosition,
  sizes = "100vw",
  priority = false,
  className,
}) => (
  <div
    className={cn(
      "relative overflow-hidden",
      // fill : remplit le parent (fond de compartiment) au lieu d'imposer un ratio.
      fill ? "absolute inset-0" : RATIO[ratio],
      className,
    )}
  >
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className="object-cover"
      style={objectPosition ? { objectPosition } : undefined}
    />
  </div>
);
