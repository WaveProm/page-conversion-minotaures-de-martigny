export const GrainVeil = ({
  strength = 0.5,
  grain = 2,
  color = "0, 0, 0",
  className = "",
  style,
}) => {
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
        ...style,
      }}
    />
  );
};
