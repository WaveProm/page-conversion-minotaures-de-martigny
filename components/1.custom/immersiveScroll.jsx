"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/lib/animations/useScrollProgress";

// Îlot client mince : pose `--p` (progression du scroll) sur son conteneur ; le
// contenu passe en children (rendu côté serveur). C'est le markup enfant qui dérive
// l'effet de `--p` (opacité, flou...). Un seul rôle : exposer la progression.

export const ImmersiveScroll = ({ className, children }) => {
  const ref = useRef(null);
  useScrollProgress(ref);

  return (
    <div ref={ref} className={className} style={{ "--p": 0 }}>
      {children}
    </div>
  );
};

export default ImmersiveScroll;
