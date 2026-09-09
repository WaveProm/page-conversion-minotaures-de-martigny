import { useEffect } from "react";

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
