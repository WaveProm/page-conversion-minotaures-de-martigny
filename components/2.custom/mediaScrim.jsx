import { cn } from "@/lib/utils";

const MediaScrim = ({ className }) => {
  return (
    <div className={cn("inset-0 absolute pointer-events-none", className)} />
  );
};

export default MediaScrim;
