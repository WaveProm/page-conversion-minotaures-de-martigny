"use client";

import { useEffect, useRef } from "react";

export const PinAtEnd = ({ className, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      el.style.setProperty(
        "--pin-top",
        `calc(100svh - ${Math.round(el.offsetHeight)}px)`,
      );
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "sticky", top: "var(--pin-top, 0px)" }}
    >
      {children}
    </div>
  );
};

export default PinAtEnd;
