import { useEffect } from "react";

// Animations JS impératives (scroll-driven). Chaque hook est neutre : il pose une
// progression, le markup consommateur en dérive ce qu'il veut (opacité, flou...).

// useScrollProgress — pose `--p` (0→1) sur l'élément : 0 quand son haut atteint le
// haut de l'écran, 1 après un écran de défilement. scroll + rAF, passif. Aucune
// config : les réglages spécifiques (rampes, etc.) vivent dans le CSS consommateur.
export const useScrollProgress = (ref) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const top = el.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / vh));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
};
