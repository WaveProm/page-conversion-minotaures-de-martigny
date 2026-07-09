            <h2 className="font-(family-name:--font-basement) uppercase col-span-12 tracking-tight font-medium leading-none text-white">
              <span className="block text-[13.2vw] md:text-[6.65vw]">
                Et si...
              </span>
              <span className="block text-[13.2vw] md:text-[6.6vw]">votre</span>
              <span className="block text-[13.2vw] md:text-[6.6vw]">
                prochain
              </span>
              <span className="block text-[13.2vw] md:text-[6.6vw]">
                coup de <span className="text-[#ff0000]">cœur</span>,
              </span>
              <span className="block text-[13.2vw] md:text-[6.6vw]">
                c’était le <span className="text-[#ff0000]">Baseball</span>
                &#x202F;?
              </span>
            </h2>

Ici, mes ratios sont parfaits à l'oeuil, mais ça peut overflow sur petit écran (petit iphone par exemple)
Trouver une solution pour que le titre garde ses proportions mais rétrecisse avec l'écran

TODO

- rendu safari : problèmes de responsivité (underflow)
- stabiliser les titres qui sont en vw (conteneur responsive, espace inscécable)
- copy junior axé baseball et non sport
- De manière générale, raccourcir les paragraphes
- Le club => L'histoire. utiliser la mise en page timeline (2008,2009, 2023, Aujourd'hui ...)
- Mettre fin de la vidéo "players" sur le diaporama & remplacer la photo des indians de Lausanne
- Ajuster le marquee : trop lent sur mobile, problème de rendu. Retirer l'abort.

- tranformer le formulaire en multistep + ajuster design

DONE

- Mettre le widget avis hero dans le marquee, remplacer le widget par l'avis "Famille"
- Retirer les Badges verts de l'offre, ils ressemblent à des boutons et sont trop petits par rapport au titre
- Le footer ne sert à rien : le réduire à un réel pied de page, genre une bande pas plus haute qu'une navbar.
- CTA bar inutile, prend de l'espace à l'écran pour très peu de gain et complexifie le projet + mauvais rendu sur safari
