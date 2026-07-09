"use client"; // ilot : le declencheur porte l'etat d'ouverture, la page reste serveur

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CTA } from "@/components/1.custom/CTA";
import { InscriptionForm } from "./inscriptionForm";

// CTA primaire + pop-up d'inscription, deployable tel quel n'importe ou sur la page.
// Mecanisme repris du POC de CTABar : overlay en portal, 2 phases sur mobile
// (carte 300ms puis plein ecran), fermeture non interruptible (240ms = 0.8 x 300).
export const InscriptionTrigger = ({ children, className, variant }) => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [phase2, setPhase2] = useState(false);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 240);
  }, []);

  // Echap + verrou de scroll STRICT : overflow:hidden ne tient pas sur iOS quand
  // le clavier s'ouvre → on fige le body (position:fixed a la position courante)
  // et on restaure la position au demontage.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);

    const scrollY = window.scrollY;
    const { body } = document;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";

    return () => {
      document.removeEventListener("keydown", onKey);
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.style.overflow = "";
      body.style.overscrollBehavior = "";
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    };
  }, [open, close]);

  // Phase 2 (mobile) : a la fin de la phase 1 (300ms), passage plein ecran.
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
    <>
      <CTA
        onClick={() => setOpen(true)}
        className={className}
        variant={variant}
      >
        {children}
      </CTA>

      {open &&
        createPortal(
          /* Clic hors de la carte = fermer ; l'equivalent clavier est Echap (gere plus haut). */
          // biome-ignore lint/a11y/noStaticElementInteractions: clic-dehors d'une modale, Echap couvre le clavier
          // biome-ignore lint/a11y/useKeyWithClickEvents: idem, Echap est l'equivalent clavier
          <div
            data-state={closing ? "closed" : "open"}
            className="fixed inset-0 z-(--z-modal) grid place-items-center overscroll-contain bg-stone-800/90 opacity-100 transition-opacity duration-300 ease-[ease] starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-240 motion-reduce:transition-none"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            {/* Morph carte → plein ecran (mobile) : width/height animes, jamais scale
                (motion2, exception conteneur a contenu) ; le parent centre en continu. */}
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Reserver mes essais offerts"
              data-state={closing ? "closed" : "open"}
              data-phase={phase2 ? "full" : "card"}
              className="max-md:overflow-hidden max-md:bg-[#F6F6F6] w-86 rounded-2xl max-md:h-136 scale-100 opacity-100 starting:scale-95 starting:opacity-0 data-[state=closed]:scale-95 data-[state=closed]:opacity-0 max-md:data-[phase=full]:w-screen max-md:data-[phase=full]:h-screen max-md:data-[phase=full]:overflow-y-auto max-md:data-[phase=full]:rounded-none max-md:[&>form]:min-h-full max-md:[&>form]:w-full max-md:[&>form]:max-w-none max-md:[&>form]:rounded-none motion-reduce:transition-none [transition:transform_400ms_var(--ease-out-quint),opacity_400ms_var(--ease-out-quint),width_400ms_var(--ease-in-out-quart),height_350ms_var(--ease-in-out-quart),border-radius_400ms_var(--ease-in-out-quart)]"
            >
              <InscriptionForm onClose={close} />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};
