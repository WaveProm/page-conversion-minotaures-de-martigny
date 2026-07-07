const GrainScrim = () => (
  <GrainVeil
    color="26, 17, 17"
    strength={0.6}
    grain={2}
    style={{
      opacity: "min(1, calc(var(--p) * 2))",
      // Couche GPU dédiée : la trame est rasterisée une fois puis seulement
      // fondue par le compositeur → plus de redessin par image = plus de flash.
      transform: "translateZ(0)",
      willChange: "opacity",
    }}
  />
);

const SoftGrainScrim = () => (
  <SoftGrainVeil
    color="27, 17, 17"
    strength={0.6}
    grain={2}
    feather={0.6}
    style={{
      opacity: "min(1, calc(var(--p) * 2))",
      transform: "translateZ(0)",
      willChange: "opacity",
    }}
  />
);

const CheckerScrim = () => (
  <CheckerVeil
    color="0, 0, 0"
    strength={1}
    square={1.5}
    style={{ opacity: "min(1, calc(var(--p) * 2))" }}
  />
);