"use client";

import { useEffect, useRef } from "react";
import ArrowUpRight from "@/components/icon/arrow-up-right";
import Image from "next/image";

// Bloc immersif — « au-delà du terrain » sur un visuel plein cadre qui se fige.
// Au scroll, un voile backdrop-blur + masque sombre entrent par-dessus le visuel
// (montée d'opacité rapide pour éviter le flou léger « sale »), puis le texte.
// Îlot client mince : un seul écouteur pilote la variable --p (0→1).
// backdrop-blur OK sur iOS (le souci venait des filtres de couleur, pas du blur).

const PRESS = [
  {
    outlet: "Le Nouvelliste",
    logo: "/nouvelliste.svg",
    articles: [
      {
        title:
          "Avec les Minotaures, Martigny vit au rythme du baseball depuis 15 ans",
        date: "juin 2023",
        url: "https://www.lenouvelliste.ch/valais/bas-valais/martigny-district/martigny-commune/avec-les-minotaures-martigny-vit-au-rythme-du-baseball-depuis-15-ans-1296891",
      },
      {
        title: "Foire du Valais : j'ai testé pour vous... le baseball",
        date: "10.10.2014",
        url: "https://www.lenouvelliste.ch/valais/valais-central/sierre-district/foire-du-valais-j-ai-teste-pour-vous-le-baseball-avec-les-minotaures-de-martigny-348132",
      },
    ],
  },
  {
    outlet: "RTS",
    logo: "/rts.svg",
    articles: [
      {
        title: "Que vaut le baseball suisse ?",
        date: "18.06.2023",
        url: "https://www.rts.ch/sport/video/sport-dimanche/14111880-que-vaut-le-baseball-suisse.html",
      },
      {
        // Couleurs locales.
        title:
          "La Suisse romande compte six clubs de baseball : découverte à Martigny",
        date: "29.08.2025",
        url: "https://www.rts.ch/play/tv/couleurs-locales/video/la-suisse-romande-compte-six-clubs-de-baseball--decouverte-a-martigny-vs?urn=urn:rts:video:ea4bcab9-f620-3060-8810-5ec3c692ce58",
      },
    ],
  },
  {
    outlet: "WBSC",
    logo: "/wbsc.svg",
    articles: [
      {
        title: "Le développement du baseball en Suisse",
        date: "04.07.2018",
        url: "https://www.wbsc.org/en/news/wbsc-supports-baseball-development-switzerland",
      },
      {
        title: "Baseball Showcase à Martigny",
        date: "28.03.2025",
        url: "https://www.wbsc.org/en/news/the-minotaures-run-successful-baseball-showcase-in-martigny-switzerland",
      },
      {
        title: "Junior Days à Martigny",
        date: "20.04.2026",
        url: "https://www.wbsc.org/en/news/minotaurs-promote-baseball-at-junior-days-in-martigny-switzerland",
      },
    ],
  },
];
export const SectionCommunity = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const top = el.getBoundingClientRect().top;
      // p : progression linéaire (0 à l'arrivée, 1 après un écran) — pilote le texte.
      const p = Math.min(1, Math.max(0, -top / vh));
      // b : progression rapide du flou (plein dès ~30 % du défilement).
      const b = Math.min(1, p / 0.3);
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--b", b.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="dark relative" style={{ "--p": 0, "--b": 0 }}>
      {/* Fond plein cadre, figé en haut de l'écran */}
      <div className="sticky top-0 z-0 h-[100svh] overflow-hidden">
        {/* Visuel net */}
        <Image
          src="/communauté-minotaures.avif"
          alt="Les Minotaures de Martigny lors d'une action dans la communauté"
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* Dégradé permanent — lisibilité du titre sur le visuel net */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/50 to-transparent" />

        <div
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(calc(var(--b) * 10px))",
            WebkitBackdropFilter: "blur(calc(var(--b) * 10px))",
            backgroundColor: "rgb(0 0 0 / calc(var(--b) * 0.6))",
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

                          <ArrowUpRight className="ml-1 inline size-3.5 align-[-0.1em]" />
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
    </div>
  );
};
