import ArrowUpRight from "@/components/icon/arrow-up-right";
import Image from "next/image";
import { PRESS } from "@/config/press";
import { ImmersiveScroll } from "@/components/1.custom/immersiveScroll";

// Bloc immersif — « au-delà du terrain » sur un visuel plein cadre qui se fige.
// Au scroll, un voile backdrop-blur + masque sombre entrent par-dessus le visuel
// (montée rapide via min(1, --p/0.3) pour éviter le flou léger « sale »), puis le texte.
// Section server : la progression --p est posée par l'îlot client ImmersiveScroll ;
// le flou/scrim en sont dérivés ici, en CSS. backdrop-blur OK sur iOS.

export const SectionCommunity = () => {
  return (
    <ImmersiveScroll className="dark relative">
      {/* Fond plein cadre, figé en haut de l'écran */}
      <div className="sticky top-0 z-0 h-svh overflow-hidden">
        {/* Visuel net */}
        <div className="absolute inset-0">
          <Image
            src="/hero/communaute-minotaures.jpg"
            alt="Les Minotaures de Martigny lors d'une action dans la communauté"
            fill
            loading="lazy"
            className="object-cover object-top"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-2/3" />

        <div
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(calc(min(1, var(--p) / 0.3) * 10px))",
            WebkitBackdropFilter: "blur(calc(min(1, var(--p) / 0.3) * 10px))",
            backgroundColor: "rgb(0 0 0 / calc(min(1, var(--p) / 0.3) * 0.6))",
          }}
        />
      </div>

      {/* Contenu — défile par-dessus le fond figé */}
      <div className="relative z-10 mt-[-100svh]">
        <div className="mx-auto max-w-content px-page">
          {/* Arrivée : le grand titre sur le visuel net */}
          <div className="flex h-svh flex-col justify-end pb-2xl">
            <h2 className="text-h1 text-white">
              Depuis 2008, nous faisons vivre le baseball en Valais
            </h2>
          </div>

          {/* Sous-section « au-delà du terrain » : sous-titre (h3) + actions.
              Titre à gauche, paragraphe à droite (desktop) ; empilé sur mobile. */}
          <div
            className="flex flex-col gap-xl py-2xl"
            style={{ opacity: "var(--p)" }}
          >
            <h3 className="text-h2 text-white">Au-delà du terrain</h3>

            <div className="grid grid-cols-12 gap-x-gutter">
              <h3 className="col-span-12 text-h3 text-white lg:col-span-3">
                La Colonie de Ravoire
              </h3>
              <p className="col-span-12 mt-s text-body text-white lg:col-span-7 lg:col-start-6 lg:mt-0">
                À la colonie de Ravoire, on fait découvrir le baseball aux
                enfants pendant leurs vacances d’été. Pour beaucoup, c’est une
                première : un sport d’équipe, de stratégie, dehors, loin des
                écrans.
              </p>
            </div>

            <div className="grid grid-cols-12 gap-x-gutter">
              <h3 className="col-span-12 text-h3 text-white lg:col-span-3">
                Des clubs liés
              </h3>
              <p className="col-span-12 mt-s text-body text-white lg:col-span-7 lg:col-start-6 lg:mt-0">
                Nous développons des liens avec l’ensemble des clubs romands et
                suisses allemands, pour permettre aux joueurs de tout âge et de
                tout niveau de pratiquer le Baseball.
              </p>
            </div>

            <div className="grid grid-cols-12 gap-x-gutter">
              <h3 className="col-span-12 text-h3 text-white lg:col-span-3">
                Dans les écoles
              </h3>
              <p className="col-span-12 mt-s text-body text-white lg:col-span-7 lg:col-start-6 lg:mt-0">
                On amène le baseball là où il n’arrive jamais seul : dans les
                écoles. Le temps d’une initiation, les enfants lancent, frappent
                courent et découvrent l'esprit d'équipe.
              </p>
            </div>

            <div className="grid grid-cols-12 gap-x-gutter">
              <h3 className="col-span-12 text-h3 text-white lg:col-span-3">
                Les Junior Days
              </h3>
              <p className="col-span-12 mt-s text-body text-white lg:col-span-7 lg:col-start-6 lg:mt-0">
                Aux Junior Days de Martigny, on plante notre cage de frappe en
                plein cœur du CERM. Des centaines d’enfants s’y sont arrêtés
                pour lancer et batter pour la première fois. Certains repartent
                avec une seule idée : revenir s’entraîner.
              </p>
            </div>

            <div className="grid grid-cols-12 gap-x-gutter">
              <h3 className="col-span-12 text-h3 text-white lg:col-span-4">
                Martigny ville propre
              </h3>
              <p className="col-span-12 mt-s text-body text-white lg:col-span-7 lg:col-start-6 lg:mt-0">
                La Ville de Martigny met ses terrains et ses infrastructures à
                notre disposition toute l’année. On lui rend la pareille : quand
                elle lance Martigny ville propre, on enfile les gants et on
                nettoie la ville avec ses habitants.
              </p>
            </div>
          </div>
        </div>
        <section>
          <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-x-gutter-wide gap-y-xl px-page py-2xl lg:grid-cols-3">
            <header className="lg:col-span-3">
              <h2 className="text-h2 text-white">Dans la presse</h2>
            </header>

            {PRESS.map((media) => (
              <div key={media.outlet}>
                <img
                  src={media.logo}
                  alt={media.outlet}
                  draggable={false}
                  className="h-8 w-auto"
                />
                <ul className="mt-m flex flex-col gap-s">
                  {media.articles.map((article) => (
                    <li key={article.url}>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group block"
                      >
                        <p className="text-body text-ink-1 group-hover:text-blue-500">
                          {article.title}

                          <ArrowUpRight className="ml-1 inline size-3 align-center" />
                        </p>
                        {article.date && (
                          <p className="mt-xs text-cap text-ink-2">
                            {article.date}
                          </p>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ImmersiveScroll>
  );
};
