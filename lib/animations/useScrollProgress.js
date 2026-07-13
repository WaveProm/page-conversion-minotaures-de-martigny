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

// useScrollFill — pose `--p` (0→1) : la pointe du remplissage suit un point d'ancrage
// fixe à 75% de la hauteur d'écran (un ancrage au bord bas rendrait le remplissage
// invisible : tout ce qui est à l'écran serait déjà rempli). 0 tant que le haut de
// l'élément est sous l'ancre, 1 quand son bas l'a franchie. Lié au scroll dans les
// deux sens. scroll + rAF, passif. Marque aussi chaque descendant [data-fill-item]
// avec `data-reached` quand le trait PLEIN l'atteint (la pointe estompée des
// `tipFadePx` derniers px ne compte pas) — le markup en dérive son style.
const FILL_ANCHOR = 0.75;

export const useScrollFill = (ref, tipFadePx = 0) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const rect = el.getBoundingClientRect();
      const p = Math.min(
        1,
        Math.max(0, (vh * FILL_ANCHOR - rect.top) / (rect.height || 1)),
      );
      el.style.setProperty("--p", p.toFixed(4));
      const solidTipY = rect.top + p * rect.height - tipFadePx;
      for (const item of el.querySelectorAll("[data-fill-item]")) {
        const reached = item.getBoundingClientRect().top <= solidTipY;
        if (item.hasAttribute("data-reached") !== reached) {
          item.toggleAttribute("data-reached", reached);
        }
      }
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
  }, [ref, tipFadePx]);
};
