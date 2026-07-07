import { WindowBorder } from "../windowBorder";
import FrostedCard from "../frostedCard";
import Stars from "./widget.stars";
import { cn } from "@/lib/utils";

const WidgetGoogleHero = ({ note, avis, className }) => {
  return (
    <WindowBorder asChild variant="dark">
      <FrostedCard className={cn("bg-transparent border-0", className)}>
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
              <Stars note={note} />
            </div>
            <p className="text-cap leading-none text-ink-1">
              {avis} avis <span className="font-medium">Google</span> vérifiés
            </p>
          </div>
        </div>
      </FrostedCard>
    </WindowBorder>
  );
};

export default WidgetGoogleHero;
