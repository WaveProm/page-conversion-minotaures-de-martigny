import FrostedCard from "../frostedCard";
import Stars from "./widget.stars";
import Image from "next/image";
import { cn } from "@/lib/utils";

const WidgetGoogleHero = ({ note, avis, className }) => {
  return (
    <FrostedCard className={cn("bg-transparent", className)}>
      <div className="flex flex-stretch gap-s">
        <Image
          src="/logo-google.svg"
          width={100}
          height={100}
          alt=""
          draggable={false}
          aria-hidden={true}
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
  );
};

export default WidgetGoogleHero;
