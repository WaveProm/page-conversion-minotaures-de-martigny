// GrainGradientVeil — la grille du GrainVeil dont l'opacité suit un dégradé spatial.
//
// Voile 100 % grain : AUCUN dégradé plein peint par-dessus. Les points de la
// trame gardent leur alpha plein jusqu'à `start` %, puis leur opacité descend
// linéairement jusqu'à 0 à `end` %. Ex : start=50, end=100 → trame pleine sur
// la moitié `from`, qui s'estompe sur l'autre moitié.
//
// Implémentation : une grille tuilée (background-size 2px) est uniforme par
// nature — le variateur natif « opacité selon la position » d'un élément est
// mask-image. Un mask ne PEINT rien : c'est un multiplicateur d'alpha appliqué
// aux points. (L'alternative — empiler des bandes à opacité décroissante —
// coupe la tuile de 2px aux jonctions : coutures + escalier + DOM inutile.)
// Pixels finaux = uniquement les grains, qui s'estompent. Statique, coût nul.
//
// Paramétrage calqué sur un dégradé CSS : from (bord dense) + start/end (%).
// start=100 → voile uniforme (= GrainVeil classique). start=0 → fondu plein cadre.

export const GrainGradientVeil = ({
  strength = 0.5, // opacité de fond entre les points (comme GrainVeil)
  grain = 2, // finesse de la trame, en px
  color = "0, 0, 0", // couleur, en RGB
  from = "bottom", // bord dense : "bottom" | "top" | "left" | "right"
  start = 50, // % (depuis `from`) où l'opacité commence à descendre
  end = 100, // % où les grains atteignent 0
  className = "",
  style,
}) => {
  const dir = {
    bottom: "to top",
    top: "to bottom",
    left: "to right",
    right: "to left",
  }[from];

  // Rampe d'alpha des grains : pleine jusqu'à start %, 0 à end %.
  const alphaRamp = `linear-gradient(${dir}, #000 ${start}%, transparent ${end}%)`;

  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: [
          `linear-gradient(rgba(${color}, 1) 1px, transparent 1px)`,
          `linear-gradient(to right, rgba(${color}, 1) 1px, rgba(${color}, ${strength}) 1px)`,
        ].join(", "),
        backgroundSize: `${grain}px ${grain}px`,
        WebkitMaskImage: alphaRamp,
        maskImage: alphaRamp,
        ...style,
      }}
    />
  );
};

export default GrainGradientVeil;
