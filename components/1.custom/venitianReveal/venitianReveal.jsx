// Voile d'entrée : stores vénitiens. Trente bandes noires qui s'écrasent en
// cascade dès l'arrivée — pas d'écran de chargement, les couches du dessous
// tournent déjà pendant le reveal. Server Component pur (zéro JS envoyé),
// sans dépendances : toute l'animation vit dans le module colocalisé, le
// dossier s'embarque tel quel dans n'importe quel projet. Absolu dans sa
// section hôte : le voile épouse exactement les couches qu'il recouvre.

import styles from "./venitianReveal.module.css";

const LINES = 30;

export const VenitianReveal = ({ className }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-20 flex flex-col"
  >
    {Array.from({ length: LINES }, (_, i) => (
      <div
        // biome-ignore lint/suspicious/noArrayIndexKey: liste statique de bandes identiques
        key={i}
        className={styles.line}
        style={{ "--line-index": i }}
      />
    ))}
  </div>
);
