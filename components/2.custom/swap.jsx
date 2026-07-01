import { cn } from "@/lib/utils";

// « Soft swap » : deux états empilés dans une cellule de grille (largeur figée sur le plus
// large, superposition exacte, aucun glissement). La couche ne fait qu'un fondu d'opacité —
// le texte reste net ; seules les icônes (<svg>) portent le blur + scale, qui se résorbent
// à l'arrivée. Présentation pure : le consommateur tient l'état via `active`.
const LAYER =
  "col-start-1 row-start-1 flex items-center justify-center gap-2 " +
  "transition-opacity duration-(--duration-200) ease-out-quad motion-reduce:transition-none " +
  "[&_svg]:shrink-0 [&_svg]:transition-[transform,filter] [&_svg]:duration-(--duration-200) [&_svg]:ease-out-quad";
const SETTLED = "[&_svg]:blur-0 [&_svg]:scale-100";
const PENDING = "[&_svg]:blur-swap [&_svg]:scale-(--scale-press)";

const Swap = ({ active, from, to, className }) => (
  <span className={cn("grid items-center", className)}>
    <span
      aria-hidden={active}
      className={cn(LAYER, active ? `opacity-0 ${PENDING}` : `opacity-100 ${SETTLED}`)}
    >
      {from}
    </span>
    <span
      aria-hidden={!active}
      className={cn(LAYER, active ? `opacity-100 ${SETTLED}` : `opacity-0 ${PENDING}`)}
    >
      {to}
    </span>
  </span>
);

export default Swap;
