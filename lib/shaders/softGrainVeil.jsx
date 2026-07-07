// SoftGrainVeil — variante anti-crénelée du GrainVeil.
//
// Même trame, même densité. Seule différence : l'arête des lignes n'est plus
// une coupure nette à 1px mais un dégradé de ~0,6px (paramètre `feather`).
// Cette arête dure est ce qui « accroche » la grille de pixels et scintille
// quand la trame défile ; en l'adoucissant, on réduit le moiré en mouvement,
// sans changer le rendu à l'arrêt (à peine plus doux).
//
// Même usage que GrainVeil : à poser DANS un conteneur positionné (overlay).

export const SoftGrainVeil = ({
  strength = 0.72, // opacité du voile (0 → 1)
  grain = 2, // finesse de la trame, en px
  color = "0, 0, 0", // couleur du voile, en RGB
  feather = 0.6, // largeur du fondu de bord, en px (0 = arête nette = GrainVeil)
  className = "",
  style,
}) => {
  const solid = `rgba(${color}, 1)`;
  const veil = `rgba(${color}, ${strength})`;
  const start = 1 - feather / 2; // début du fondu, autour du bord à 1px
  const end = 1 + feather / 2; // fin du fondu

  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: [
          `linear-gradient(${solid} ${start}px, transparent ${end}px)`,
          `linear-gradient(to right, ${solid} ${start}px, ${veil} ${end}px)`,
        ].join(", "),
        backgroundSize: `${grain}px ${grain}px`,
        ...style,
      }}
    />
  );
};

export default SoftGrainVeil;
