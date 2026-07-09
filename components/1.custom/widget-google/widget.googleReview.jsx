import { cn } from "@/lib/utils";
import Stars from "./widget.stars";

const AVATAR_COLORS = [
  "oklch(54.1% 0.281 293.009)",
  "oklch(55.3% 0.195 38.402)",
  "oklch(59.6% 0.145 163.225)",
  "oklch(60.9% 0.126 221.723)",
  "oklch(71.8% 0.202 349.761)",
];

const pickColor = (name) =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

// Forme commune des pastilles (avatar initiale + pastille "+N") : taille, rond et
// ombre en une seule source — les deux doivent rester identiques. Le reste (fond,
// couleur de texte) vit chez l'appelant.
const AVATAR_SHELL =
  "flex size-10 shrink-0 items-center justify-center rounded-full text-[1.1rem] font-medium shadow-blue-950/50 shadow-sm";

const Avatar = ({ name, className }) => (
  <div
    className={cn(AVATAR_SHELL, "text-white", className)}
    style={{ backgroundColor: pickColor(name) }}
    aria-hidden="true"
  >
    {name.charAt(0).toUpperCase()}
  </div>
);

const AvatarGroup = ({ people, max = 3 }) => {
  const extra = people.length - max;
  return (
    <div className="flex -space-x-3">
      {people.slice(0, max).map((p, i) => (
        <Avatar key={i} name={`${p.prenom} ${p.nom}`} />
      ))}
      {extra > 0 && (
        <div className={cn(AVATAR_SHELL, "bg-white text-ink-2")}>+{extra}</div>
      )}
    </div>
  );
};

const WidgetGoogleReview = ({
  prenom = "",
  nom = "",
  note = 5,
  temps = "",
  texte = "",
  meta = "",
  nouveau = false,
  className,
}) => {
  const name = nom ? `${prenom} ${nom}` : prenom;

  return (
    <article className={cn("flex flex-col gap-s", className)}>
      <header className="flex items-start gap-s">
        <Avatar name={name} />
        <div className="flex flex-col">
          <span className="text-body font-medium text-ink-1">{name}</span>
          {meta && <span className="text-cap text-ink-2">{meta}</span>}
        </div>
      </header>

      <div className="flex items-center gap-s">
        <Stars note={note} size="1rem" />
        {temps && <span className="text-cap text-ink-2">il y a {temps}</span>}
        {nouveau && (
          <span className="rounded border border-separator px-xs py-0.5 text-cap font-medium text-ink-2">
            Nouveau
          </span>
        )}
      </div>

      <p className="text-body text-ink-2">{texte}</p>
    </article>
  );
};

export { Avatar, AvatarGroup, WidgetGoogleReview };
