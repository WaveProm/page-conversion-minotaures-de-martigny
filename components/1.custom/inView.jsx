"use client";

import { useEffect, useRef, useState } from "react";

// Îlot client mince : pose l'attribut data-shown sur son wrapper dès qu'il entre
// dans le viewport, une seule fois. Sert à déclencher une animation CSS one-shot
// au scroll (ici, le reveal en stagger des premières photos joueurs).
export const InView = ({ children, className, style }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      data-shown={shown ? "" : undefined}
    >
      {children}
    </div>
  );
};
