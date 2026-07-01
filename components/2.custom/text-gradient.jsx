import * as React from "react";
import { cn } from "@/lib/utils";

const TextGradient = React.forwardRef(
  (
    {
      children,
      className,
      spread = 22,
      highlightColor = "var(--background)",
      baseColor = "var(--muted-foreground)",
      duration = 2,
      style,
      ...props
    },
    ref,
  ) => {
    const inlineStyle = {
      "--spread": `${spread}px`,
      ...style,
      backgroundImage: `linear-gradient(90deg, transparent calc(50% - var(--spread)), ${highlightColor} 50%, transparent calc(50% + var(--spread))), linear-gradient(${baseColor}, ${baseColor})`,
      backgroundSize: "250% 100%, 100% 100%",
      animation: `text-gradient-shift ${duration}s linear infinite`,
    };

    return (
      <span
        ref={ref}
        className={cn(
          "relative inline-block bg-clip-text text-transparent",
          "[background-repeat:no-repeat,padding-box]",
          className,
        )}
        style={inlineStyle}
        {...props}
      >
        <style>
          {`
          @keyframes text-gradient-shift {
            from { background-position: 100% center; }
            to { background-position: 0% center; }
          }
        `}
        </style>
        {children}
      </span>
    );
  },
);

TextGradient.displayName = "TextGradient";

export { TextGradient };
export default TextGradient;
