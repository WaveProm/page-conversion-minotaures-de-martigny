import {
  WidgetGoogleReview,
  AvatarGroup,
} from "@/components/1.custom/widget-google/widget.googleReview";
import Stars from "@/components/1.custom/widget-google/widget.stars";

const REVIEWS = [
  {
    prenom: "Lo",
    nom: "Dems",
    temps: "3 semaines",
    meta: "8 avis",
    nouveau: true,
    texte:
      "Une super équipe pro, bienveillante, enthousiaste et pleine de belles énergies !",
  },
  {
    prenom: "Alyssa",
    nom: "Turchi",
    temps: "un mois",
    meta: "1 avis",
    texte:
      "Super équipe même +, une famille ! Bonne vibe et surtout beaucoup de personne bienveillante",
  },
  {
    prenom: "Denis",
    nom: "Thiévent",
    temps: "10 mois",
    meta: "Local Guide · 24 avis · 4 photos",
    texte: "Plus qu’une équipe !",
  },
  {
    prenom: "Laszlo",
    nom: "Raats",
    temps: "7 ans",
    meta: "Local Guide · 6 avis · 3 photos",
    texte:
      "Endroit idéal pour se détendre, faire du sport et profiter d’une partie de baseball. Ambiance conviviale et positive garantie.",
  },
  {
    prenom: "Sebastien",
    nom: "Boudet",
    temps: "8 ans",
    meta: "Local Guide · 52 avis · 213 photos",
    texte: "Allez Mino",
  },
  { prenom: "MohsenCorp", nom: "", temps: "2 semaines" },
  { prenom: "adeline", nom: "turchi", temps: "3 mois" },
  { prenom: "Adiel", nom: "", temps: "9 mois" },
  { prenom: "Laurent", nom: "Lebet", temps: "2 ans" },
  { prenom: "Boris", nom: "M. Vega Molina", temps: "2 ans" },
  { prenom: "Steve", nom: "Gogniat", temps: "6 ans" },
  { prenom: "Frédéric", nom: "Maret", temps: "7 ans" },
  { prenom: "Gouilliaume", nom: "1er", temps: "9 ans" },
];

const NOTE = 5;
const withComment = REVIEWS.filter((r) => r.texte);
const withoutComment = REVIEWS.filter((r) => !r.texte);

export const SectionReviews = () => {
  return (
    <section className="border-t border-black/15">
      <div className="flex flex-col mx-auto max-w-[50vw] px-page">
        <header>
          <h2 className="text-[48px] font-semibold tracking-tighter">
            Ce que les joueurs en disent
          </h2>
          <p className="mt-xs text-sub text-ink-2">
            Martigny District Baseball – Minotaures
          </p>

          <div
            style={{ "--star": "1.4rem" }}
            className="mt-s flex items-baseline gap-xs text-h2 leading-none"
          >
            <span className="text-ink-1">5.0</span>
            <Stars
              note={NOTE}
              size="var(--star)"
              className={"translate-y-[0.075em]"}
            />
            <span className="text-[1rem] font-normal text-ink-2">
              {REVIEWS.length} avis
            </span>
          </div>
        </header>

        <div className="mt-xl divide-y divide-separator">
          {withComment.map((review, i) => (
            <WidgetGoogleReview
              key={i}
              {...review}
              note={NOTE}
              className="py-l first:pt-0"
            />
          ))}

          <div className="flex items-center gap-s py-l">
            <AvatarGroup people={withoutComment} />
            <p className="font-medium text-ink-1 text-body">
              {withoutComment.length} autres personnes ont noté 5/5
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
