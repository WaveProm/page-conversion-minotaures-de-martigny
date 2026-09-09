"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/lib/animations/useScrollProgress";

export const ImmersiveScroll = ({ className, children }) => {
  const ref = useRef(null);
  useScrollProgress(ref);

  return (
    <div ref={ref} className={className} style={{ "--p": 0 }}>
      {children}
    </div>
  );
};

export default ImmersiveScroll;
