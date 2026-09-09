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
