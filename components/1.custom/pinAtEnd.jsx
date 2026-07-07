"use client";

import { useEffect, useRef } from "react";

// Île client minuscule : laisse son contenu défiler normalement sur toute sa
// longueur, puis le FIGE pile quand son bord bas atteint le bas de l'écran.
// Mécanisme : position sticky avec un top négatif (100svh − hauteur du bloc).
// Le déclencheur est donc exactement « bord bas = bas du viewport », mais le
// gel est fait nativement par le navigateur (compositeur) : pas d'écouteur de
// scroll, pas de bascule fixed/absolute qui sauterait d'une frame, aucun
// re-render. Le seul JS : mesurer la hauteur (ResizeObserver) → poser --pin-top.

export const PinAtEnd = ({ className, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      el.style.setProperty(
        "--pin-top",
        `calc(100svh - ${Math.round(el.offsetHeight)}px)`,
      );
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "sticky", top: "var(--pin-top, 0px)" }}
    >
      {children}
    </div>
  );
};

export default PinAtEnd;
