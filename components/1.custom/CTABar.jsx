"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CTA, CTAIcon } from "@/components/1.custom/CTA";
import { InscriptionForm } from "@/components/1.custom/inscriptionForm";
import { GrainVeil } from "../../lib/shaders/grainVeil";

// Barre de CTA. Transparente + backdrop-blur. Cachée sur le
// hero, elle glisse en place juste après (drawer) et s'ajuste au fond : texte clair
// sur section sombre, foncé sur section claire. SANS useState : un IntersectionObserver
// écrit data-bg + transform sur l'élément, tout le style suit en CSS. Aucun re-render.
export const CtaBar = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [phase2, setPhase2] = useState(false);

  // Fermeture NON interruptible : on joue la sortie (data-state=closed) puis on
  // demonte apres la duree de sortie (240ms = 0.8 x 300). Simple par choix : seuls
  // les panneaux glissables (sidebar, menu mobile) exigent l'interruptibilite.
  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 240);
  }, []);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const sections = [...bar.parentElement.children].filter((c) => c !== bar);
    if (!sections.length) return;
    const hero = sections[0];

    // Un seul IntersectionObserver pour les deux comportements. Une fine ligne de
    // détection est posée juste sous la barre : la section qui la franchit pilote
    // tout — si c'est le hero, la barre se cache (drawer) ; sinon elle se montre et
    // prend le thème de la section (.dark → texte clair). Le navigateur calcule les
    // croisements hors du thread principal : aucun reflow par frame, aucun écouteur
    // de scroll permanent. Le callback ne se déclenche qu'au passage d'une frontière.

    let observer;
    const build = () => {
      if (observer) observer.disconnect();
      const barH = bar.offsetHeight;
      const bottom = Math.max(0, window.innerHeight - barH - 2);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const onHero = entry.target === hero;
            bar.style.transform = onHero
              ? "translateY(-100%)"
              : "translateY(0)";
            // Rentree : hidden en plus du translate, sinon l'overscroll Safari la
            // devoile au-dessus du viewport. visibility se transitionne avec le slide.
            bar.style.visibility = onHero ? "hidden" : "visible";
            if (!onHero) {
              bar.dataset.bg = entry.target.classList.contains("dark")
                ? "dark"
                : "light";
            }
          }
        },
        { rootMargin: `-${barH}px 0px -${bottom}px 0px` },
      );
      sections.forEach((s) => observer.observe(s));
    };
    build();
    // Hauteur de barre / d'écran change au resize → on reconstruit la ligne.
    window.addEventListener("resize", build);
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("resize", build);
    };
  }, []);

  // Overlay ouvert : Echap ferme, et on verrouille le scroll du fond.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  // Phase 2 (mobile) : a la fin de la phase 1 (300ms), on passe en plein ecran.
  // Le gate max-md du CSS rend ce toggle sans effet sur desktop.
  useEffect(() => {
    if (!open) {
      setPhase2(false);
      return;
    }
    const id = window.setTimeout(() => setPhase2(true), 300);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <div
      ref={ref}
      data-bg="light"
      style={{ transform: "translateY(-100%)", visibility: "hidden" }}
      className="group fixed inset-x-0 top-0 z-50 h-13 border-b transition-[transform,background-color,border-color,visibility] duration-450 ease-out-quint will-change-transform data-[bg=dark]:border-white/10 data-[bg=dark]:bg-transparent data-[bg=light]:border-black/10 data-[bg=light]:bg-transparent"
    >
      {/* Voile tramé façon basement.studio : remplace un vrai backdrop-blur
          (coûteux) par une fine trame. Deux voiles superposés — noir et blanc —
          dont on croise l'opacité selon le fond : fondu doux quand la barre
          passe d'une section sombre à claire (calé sur la bascule de thème). */}
      <GrainVeil
        color="0, 0, 0"
        className="opacity-0 transition-opacity duration-250 ease group-data-[bg=dark]:opacity-100"
      />
      <GrainVeil
        color="255, 255, 255"
        className="opacity-0 transition-opacity duration-250 ease group-data-[bg=light]:opacity-100"
      />

      <div className="relative mx-auto flex max-w-content items-center justify-between px-page py-xs">
        <span className="text-sub font-medium transition-colors group-data-[bg=dark]:text-white group-data-[bg=light]:text-ink-1">
          <div className="flex flex-row items-center gap-2">
            <img src="/martigny-baseball-icon.svg" alt="" className="h-7" />
            <img src="/martignylion.svg" alt="" className="h-9" />
          </div>
        </span>

        <CTA
          onClick={() => setOpen(true)}
          className="bg-red-600 text-white text-[0.8rem] py-1.5 rounded-[14px]"
        >
          Je veux mes essais offerts
          <CTAIcon src="/chevron-dots.svg" className={"h-3.5"} />
        </CTA>
      </div>
    </div>
  );
};

/**
       {open &&
        createPortal(
          <div
            data-state={closing ? "closed" : "open"}
            className="fixed inset-0 z-(--z-modal) grid place-items-center bg-stone-800/90 opacity-100 transition-opacity duration-300 ease-[ease] starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-240 motion-reduce:transition-none"
            onClick={close}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Reserver mes essais offerts"
              data-state={closing ? "closed" : "open"}
              data-phase={phase2 ? "full" : "card"}
              onClick={(e) => e.stopPropagation()}
              className="max-md:overflow-hidden max-md:bg-[#F6F6F6] w-86 rounded-2xl max-md:h-136 scale-100 opacity-100 starting:scale-95 starting:opacity-0 data-[state=closed]:scale-95 data-[state=closed]:opacity-0 max-md:data-[phase=full]:w-screen max-md:data-[phase=full]:h-screen max-md:data-[phase=full]:rounded-none max-md:[&>form]:size-full max-md:[&>form]:max-w-none max-md:[&>form]:rounded-none motion-reduce:transition-none [transition:transform_400ms_var(--ease-out-quint),opacity_400ms_var(--ease-out-quint),width_400ms_var(--ease-in-out-quart),height_350ms_var(--ease-in-out-quart),border-radius_400ms_var(--ease-in-out-quart)]"
            >
              <InscriptionForm onClose={close} />
            </div>
          </div>,
          document.body,
        )}
 */
