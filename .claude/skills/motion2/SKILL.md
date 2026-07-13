---
name: motion2
description: Règles d'implémentation des animations d'interface WaveProm (courbes, durées, performance, ancrage). À charger pour écrire ou régler toute animation UI : bouton, dropdown, select, popover, tooltip, modal, drawer, toast, accordéon, transition d'état, apparition de panneau, hover. Périmètre UI pur, durée ≤ 300ms ; exclut l'immersif, le cinématique et le stagger décoratif. Toute valeur de durée, de courbe et de seuil vit dans ce skill et nulle part ailleurs.
---

# motion2

Ce skill est la source unique des valeurs de durée, de courbe et de seuil des animations d'interface. Il dit le COMMENT : quelle courbe, quelle durée, quelle propriété animer, depuis quelle origine. Il ne dit pas le QUAND animer (autorisation), reporté depuis le skill motion. Du général au précis : périmètre, puis courbes, durées, performance, ancrage.

## Périmètre

**Périmètre :** animations d'interface de durée ≤ `300ms`. (Liste d'exemples non-exhaustive : bouton, dropdown, select, popover, tooltip, modal, drawer, toast, accordéon, transition d'état.)

**Hors périmètre :** animation immersive, moment cinématique, stagger décoratif. Explication : le stagger appuie une intention émettrice, il ne confirme pas une action utilisateur.

**Source unique :** toute valeur de durée, de courbe et de seuil vit dans ce skill ; motion-review n'en redéclare aucune.

## Courbes

Tokens (valeur exacte, rôle) :

| Token                 | Valeur                                 | Rôle                                                                      |
| --------------------- | -------------------------------------- | ------------------------------------------------------------------------- |
| `--ease-out-quad`     | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | press et retour d'action directe (court)                                  |
| `--ease-out-quint`    | `cubic-bezier(0.23, 1, 0.32, 1)`       | apparition d'overlay, entrée ou sortie de viewport (la courbe UI franche) |
| `--ease-in-out-quart` | `cubic-bezier(0.77, 0, 0.175, 1)`      | déplacement ou morph d'un élément déjà visible                            |
| `--ease-drawer`       | `cubic-bezier(0.32, 0.72, 0, 1)`       | drawer, sheet                                                             |

**Noms distincts :** nommer les tokens distinctement de `ease-out` et `ease-in-out` de Tailwind. Explication : ne pas écraser les défauts de Tailwind.

Arbre de décision, à lire dans l'ordre :

**Étage 0, à trancher avant tout choix de courbe (priorité absolue) :** ces éléments n'ont aucune transition ; leur état final est instantané, y compris sous `@media (hover: hover)`. (Liste d'exemples non-exhaustive : infobulle (tooltip), carte au survol (hover card), survol d'un élément d'un choix répété (item de menu, ligne de liste, onglet, navigation locale), action clavier, palette de commandes, sélection, bascule fréquente (toggle, switch, checkbox, onglet).) Un élément vu 100+ fois par jour n'est jamais animé.

**Étage 1, choix de courbe :**

| Cas                                                                                                                                    | Courbe                |
| -------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| apparition ou disparition d'un overlay déclenché (dropdown, select, popover, menu, modal, dialog, toast), entrée ou sortie de viewport | `--ease-out-quint`    |
| press ou retour d'action directe                                                                                                       | `--ease-out-quad`     |
| glissement depuis un bord (drawer, sheet)                                                                                              | `--ease-drawer`       |
| déplacement ou morph d'un élément déjà visible (réagencement, FLIP, redimensionnement visible)                                         | `--ease-in-out-quart` |
| hover sur un élément unique actionnable, sous `@media (hover: hover) and (pointer: fine)`                                              | `ease`                |
| fondu d'opacité pur sans déplacement, et flou de masquage qui l'accompagne                                                             | `ease`                |
| mouvement à vitesse constante (loader, marquee, progression réelle)                                                                    | `linear`              |

**Critère morph contre apparition :** l'élément était-il visible et positionné juste avant le mouvement ? Oui : déplacement ou morph, `--ease-in-out-quart`. Non (`opacity: 0`, hors-champ, `display: none`) : apparition, ease-out.

**Pas d'ease-in déclenché :** ne jamais utiliser `ease-in` sur une animation UI déclenchée par l'utilisateur.

## Durées

**Plafond :** durée ≤ `300ms`.

**Échelle indexée :** `durée(i) = 100ms, +50ms par palier`, i entier de 0 à 4 ; valeurs `100ms`, `150ms`, `200ms`, `250ms`, `300ms`. Tokens `--motion-step-0` à `--motion-step-4`, alias de `--duration-100` à `--duration-300`. Explication : même esprit que la concentricité des radius, on calcule l'index, on ne devine pas la durée.

**Index :** `i = max(i_rôle, floor(A / 96px))`. i_rôle = plancher de la table de rôle. A = dimension de l'élément parallèle à l'axe du mouvement (translate vertical : hauteur ; translate horizontal : largeur ; scale sans translate : plus grande dimension). Le seuil `--motion-threshold` = `96px` est le seul réglage libre du système. Explication : le rôle pose le plancher, la taille ne peut que monter le palier ; un petit panneau garde la durée de son rôle.

**Table de rôle :**

| Rôle                                       | i   |
| ------------------------------------------ | --- |
| bouton, press, copie                       | i0  |
| popover                                    | i1  |
| dropdown, select, menu contextuel, menubar | i2  |
| modal, dialog                              | i3  |
| drawer, sheet, changement de vue           | i4  |

**Bandes de lecture :** micro = i0 à i1 (`100ms` à `150ms`) ; standard = i1 à i3 (`150ms` à `250ms`) ; modal et drawer = i2 à i4 (`200ms` à `300ms`).

**Sortie :** `durée_sortie = 0.8 de durée_entrée, plancher 80ms` (token `--motion-exit-factor` = `0.8`) ; valeurs `80ms`, `120ms`, `160ms`, `200ms`, `240ms`.

**Déplacement > `384px` :** la durée sature à `300ms`. Explication : le plafond UI prime sur la proportionnalité distance/durée.

## Performance

**Propriétés animables :** n'animer que `transform` et `opacity`. Explication : animer `width`, `height`, `margin`, `padding`, `top` ou `left` déclenche layout + paint + composite.

**Exception — redimensionner un conteneur à contenu :** agrandir ou réduire un élément qui porte du contenu (form, carte, panneau) → anime `width`/`height` (et `border-radius`), jamais `transform: scale` (scale déforme le contenu). Centre par le **parent** (`grid place-items-center`), jamais par une position sur l'enfant : `width`/`height` relaient le layout à chaque frame, donc le parent **re-centre en continu** — croissance symétrique depuis le centre, zéro position animée. Règle : le parent possède la position, l'enfant la taille. Coût layout assumé (un seul élément, ≤ un morph). Exemple : ouverture plein écran mobile du formulaire d'inscription.

**Déplacement :** déplacer via `translate` (`translateX`, `translateY`). Explication : déclenche le composite seul.

**translate en pourcentage :** sur l'axe du mouvement uniquement (Y pour haut et bas, X pour gauche et droite), jamais l'axe transverse. Explication : `translateY(100%)` masqué vers `translateY(0)` visible fonctionne quelle que soit la taille.

**Transform 3D :** `transform-style: preserve-3d`.

**Interruptibilité — périmètre restreint :** exiger l'interruptibilité (reprise en douceur si l'état s'inverse à mi-course) UNIQUEMENT pour les panneaux à inversion continue : sidebar et menu mobile. Là seulement, animer par transition sur un composant monté par soi.

**Overlays déclenchés (modal, dialog, drawer, popover, menu, toast) : interruptibilité NON requise.** Jouer l'entrée et la sortie sans la gérer — montage puis démontage retardé de la durée de sortie, ou keyframes. Ne pas ajouter `allow-discrete`, suivi de présence ni machine à états : complexité inutile.

**Transition ou keyframe :** transition pour un état réversible (pas de redéclaration) ; keyframe pour une apparition one-shot non réversible.

**Apparition au montage :** `@starting-style`. Explication : remplace le pattern useEffect/data-mounted ; repli sur l'attribut data-mounted si le support est insuffisant.

**Animation programmatique :** WAAPI (`element.animate`). Explication : interruptible, accéléré matériellement, sans librairie ; anime.js v4 pour les cas complexes.

**Offset dynamique par élément :** écrire `element.style.transform` directement. Explication : une variable CSS posée sur un ancêtre partagé recalcule tous ses enfants ; si une variable est nécessaire, la poser sur l'élément seul.

**Flou de masquage :** `filter: blur(var(--blur-swap))` pendant une transition imparfaite (token `--blur-swap` = `2px`).

**transition: all interdit :** lister les propriétés exactes. (Liste d'exemples non-exhaustive : `transition: transform 200ms, opacity 200ms`.)

## Ancrage et empilement

**Origine d'un panneau ancré (popover, menu, dropdown, menu contextuel) :** position du déclencheur, via la variable de l'overlay (`origin-(--radix-...-transform-origin)`). Explication : le panneau doit rester visible entièrement, sans scroll interne dû à une origine fausse.

**Origine d'une modale :** `center`.

**Empilement :** panneau ancré : `--z-popover` ; modale et drawer : `--z-modal`.

**Scale d'entrée :** partir de `opacity: 0` et d'un scale ≥ `0.95`, jamais `scale(0)`. Tokens `--scale-enter-lg` = `0.95` (éléments i ≥ 2), `--scale-enter-sm` = `0.97` (éléments i ≤ 1) ; press `--scale-press` = `0.97`.

Les valeurs des tokens vivent dans globals.css.
