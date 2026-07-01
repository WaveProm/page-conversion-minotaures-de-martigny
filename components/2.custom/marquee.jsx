"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

// Défilement infini SANS couture, robuste à la largeur du contenu.
// On mesure un jeu, on duplique assez pour couvrir 2× le conteneur (nombre PAIR),
// puis translateX(-50%) tombe pile sur un nombre entier de jeux → aucun trou,
// quel que soit le nombre d'éléments. Chaque jeu porte son écart de fin.
const Marquee = ({
  children,
  duration = "40s",
  gap = "var(--space-xl)",
  direction = "right",
  fade = true,
  className,
}) => {
  const containerRef = useRef(null);
  const setRef = useRef(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const compute = () => {
      const set = setRef.current;
      const container = containerRef.current;
      if (!set || !container || set.scrollWidth === 0) return;
      const needed = Math.ceil((container.offsetWidth * 2) / set.scrollWidth);
      setCopies(Math.max(2, needed % 2 === 0 ? needed : needed + 1));
    };
    compute();
    const ro = new ResizeObserver(compute);
    if (containerRef.current) ro.observe(containerRef.current);
    if (setRef.current) ro.observe(setRef.current);
    return () => ro.disconnect();
  }, [children, gap]);

  const maskImage =
    "linear-gradient(to right, transparent, #000 25%, #000 85%, transparent)";

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden", className)}
      style={fade ? { maskImage, WebkitMaskImage: maskImage } : undefined}
    >
      <div
        className="marquee-track flex w-max"
        data-direction={direction === "right" ? "right" : undefined}
        style={{ "--marquee-duration": duration }}
      >
        {Array.from({ length: copies }).map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? setRef : undefined}
            aria-hidden={i !== 0 ? "true" : undefined}
            className="flex shrink-0 items-center"
            style={{ gap, paddingInlineEnd: gap }}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
