import { cn } from "@/lib/utils";
import FrostedCard from "../frostedCard";
import Stars from "./widget.stars";

const WidgetGoogleHero = ({ note = "5", className }) => {
  return (
    <FrostedCard className={cn("bg-transparent border-white/15", className)}>
      <div className="flex flex-stretch gap-s">
        <img
          src="/logo-google.svg"
          draggable={false}
          role="presentation"
          className="h-10 w-auto shrink-0 saturate-[1.2]"
        />

        <div className="flex flex-col justify-between">
          <div className="flex items-baseline gap-xs text-h3">
            <p className="leading-none text-white">{note}/5</p>
          </div>
          <Stars note={note} />
        </div>
      </div>
    </FrostedCard>
  );
};

export default WidgetGoogleHero;
