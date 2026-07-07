// CheckerVeil — 3ᵉ type de voile : un DAMIER de carrés pleins alternés
// transparent / opaque (au lieu de la grille de lignes du GrainVeil).
//
// Pourquoi : la grille a de fines lignes séparées par des micro-espacements ;
// au scroll, ces lignes « bavent »/scintillent (effet de repaint). Le damier
// n'a que des carrés pleins qui se touchent en diagonale → aucune ligne fine,
// rendu stable en mouvement.
//
// Même usage que GrainVeil : à poser DANS un conteneur positionné (overlay).

export const CheckerVeil = ({
  square = 2,        // côté d'un carré, en px
  color = "0, 0, 0", // couleur des carrés opaques, en RGB
  strength = 0.7,    // opacité des carrés opaques (0 → 1)
  className = "",
  style,
}) => {
  const c = `rgba(${color}, ${strength})`;
  const tile = square * 2; // une tuile = 2×2 carrés

  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: `conic-gradient(${c} 0 25%, transparent 25% 50%, ${c} 50% 75%, transparent 75% 100%)`,
        backgroundSize: `${tile}px ${tile}px`,
        ...style,
      }}
    />
  );
};

export default CheckerVeil;
