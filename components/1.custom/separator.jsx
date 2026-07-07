import { cn } from "@/lib/utils";

export const Separator = ({ orientation = "horizontal", className = "" }) => {
  return (
    <hr
      className={cn(
        "m-0 shrink-0 border-0 bg-separator",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
    />
  );
};

export default Separator;
