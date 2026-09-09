export const SoftGrainVeil = ({
  strength = 0.72,
  grain = 2,
  color = "0, 0, 0",
  feather = 0.6,
  className = "",
  style,
}) => {
  const solid = `rgba(${color}, 1)`;
  const veil = `rgba(${color}, ${strength})`;
  const start = 1 - feather / 2;
  const end = 1 + feather / 2;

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
