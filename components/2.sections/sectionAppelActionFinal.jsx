import { CTAGroup } from "@/components/1.custom/CTA";
import { InView } from "@/components/1.custom/inView";

// Lignes du corps : revelees l'une apres l'autre, rythme de generique de fin.
const BODY = [
  "La balle claque sur ta batte et toute ton équipe se lève.",
  "Tu joues pour gagner.",
  "Tu participes au championnat suisse.",
  "Le même jeu qui remplit les stades de New York à Tokyo, joué ici, sous les couleurs des Minotaures.",
];

// Ecart entre deux revelations. L'index du bloc le multiplie : le rythme se
// recale tout seul si une ligne est ajoutee ou retiree.
const STEP_MS = 200;
const delay = (index) => ({ animationDelay: `${index * STEP_MS}ms` });

// Bloc de cloture cinematique : plein ecran, fond #000, contenu centre.
// InView (IntersectionObserver, one-shot) pose data-shown a l'entree dans le
// viewport et declenche le reveal en stagger. Le climax "Jusqu'où iras-tu ?"
// arrive en avant-dernier, avant l'appel a l'action.
export const SectionAppelFinal = () => {
  return (
    <section id="rejoindre" className="flex min-h-svh items-center bg-black">
      <InView className="mx-auto w-full max-w-content px-page py-2xl">
        <div className="mx-auto max-w-184 text-center">
          <p
            style={delay(0)}
            className="credits-reveal mt-xl font-semibold text-[48px] tracking-tighter leading-none text-white"
          >
            Imagine...
          </p>

          <div className="mt-m flex flex-col gap-m">
            {BODY.map((line, i) => (
              <p
                key={line}
                style={delay(i + 1)}
                className="credits-reveal text-2xl leading-normal tracking-tight text-white"
              >
                {line}
              </p>
            ))}
          </div>

          <h2
            style={delay(BODY.length + 1)}
            className="credits-reveal mt-xl font-semibold text-[48px] tracking-tighter leading-none text-white"
          >
            Alors, Jusqu'où iras-tu ?
          </h2>

          <p
            style={delay(BODY.length + 2)}
            className="credits-reveal mt-l text-2xl tracking-tight text-white"
          >
            À toi de tenter le coup.
          </p>

          <hr
            style={delay(BODY.length + 3)}
            className="credits-reveal mx-auto my-xl h-px w-16 border-0 bg-white/25"
          />

          <div
            style={delay(BODY.length + 4)}
            className="credits-reveal flex justify-center"
          >
            <CTAGroup variant="light" />
          </div>
        </div>
      </InView>
    </section>
  );
};
