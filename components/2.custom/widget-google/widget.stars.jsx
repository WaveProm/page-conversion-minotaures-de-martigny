import { cn } from "@/lib/utils";

const GOLD = "#FBBC05";

const StarRow = ({ size, className }) => (
  <div className={cn("flex w-max", className)}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 245"
        className="w-auto shrink-0"
        style={{ height: size }}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="m56,237 74-228 74,228L10,96h240" />
      </svg>
    ))}
  </div>
);

const Stars = ({ note, max = 5, size = "1em", className }) => {
  const ratio = Math.min(Math.max(note, 0), max) / max;
  return (
    <div
      className={cn("relative inline-flex", className)}
      role="img"
      aria-label={`${note} sur ${max}`}
    >
      <StarRow size={size} className="text-black/15 dark:text-white/20" />
      <div
        className="absolute top-0 left-0 h-full overflow-hidden"
        style={{ width: `${ratio * 100}%`, color: GOLD }}
      >
        <StarRow size={size} />
      </div>
    </div>
  );
};

export default Stars;
