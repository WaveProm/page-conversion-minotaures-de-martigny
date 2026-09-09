export const GrainGradientVeil = ({
  strength = 0.5,
  grain = 2,
  color = "0, 0, 0",
  from = "bottom",
  start = 50,
  end = 100,
  className = "",
  style,
}) => {
  const dir = {
    bottom: "to top",
    top: "to bottom",
    left: "to right",
    right: "to left",
  }[from];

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
