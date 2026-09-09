export const CheckerVeil = ({
  square = 2,
  color = "0, 0, 0",
  strength = 0.7,
  className = "",
  style,
}) => {
  const c = `rgba(${color}, ${strength})`;
  const tile = square * 2;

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
