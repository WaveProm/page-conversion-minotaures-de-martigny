---
name: interface
description: Système visuel d'interface des pages de conversion WaveProm (single page, Next.js) : grille, mise en page, hiérarchie, typographie, espacement, couleur, profondeur, responsive. À appliquer systématiquement à la création et à la relecture d'une page de conversion WaveProm : toute décision de placement, de structure, d'alignement ou de hiérarchie visuelle relève de ce skill. Se déclenche dès qu'on compose ou relit l'interface d'une page de conversion.
---

# Interface — système visuel de mise en page

Skill à appliquer systématiquement à la création et à la relecture des pages de conversion WaveProm (single page, Next.js).

## Périmètre

Mise en page statique de l'interface d'une page de conversion.

## Hors périmètre

Tout ce qui n'est pas défini dans « Périmètre ».

## Règles couvertes

- Système de grille à appliquer
- Mise en page et organisation
- Responsive Design
- Espacement
- Typographie
- Polices
- Couleur
- Profondeur
- Rayons `border-radius`
- Espaces blancs
- Éléments décoratifs

# Philosophie & Éthos

C'est une **discipline, pas un style visuel** : aligné, hiérarchisé, sans rien d'arbitraire. Ça ne veut pas dire flat, anguleux, ni coins carrés. La profondeur, les arrondis, les surfaces douces restent permis. Le but : hiérarchie et lisibilité, jamais un look sévère.

- La **hiérarchie visuelle reflète la hiérarchie réelle du contenu**. On ne grossit jamais un élément secondaire pour l'apparence.
- La **Retenue** : moins d'éléments, moins de tailles, moins de styles = plus de force. Si c'est de trop, on enlève.

# Système de grille à appliquer

## Vocabulaire

- Grille : la trame de 12 colonnes.
- Cellule : une case de la grille.
- Bloc : une continuité de n cellules (`col-start-N col-span-n`).
- Arête : la ligne de colonne où démarre le bord gauche d'un bloc (`col-start`).
- Ligne de suspension : la ligne horizontale où des blocs partagent leur bord haut (`items-start`).

## Règles

- **Sur chaque section, utilise une grille de 12 colonnes**
- **Conteneur :** une section centre son contenu dans `max-w-content` (`1200px`), marge latérale `page`.
- **Gouttière :** `gap-gutter` (`16px` mobile, `24px` desktop) entre les colonnes de la grille base de 12. Le bento, module dense, fait exception (voir Mise en page bento).
- **Arêtes :** 2 à 3 par écran, chacune réutilisée ≥ 2 fois. Une arête à usage unique = orphelin, réaligne le bloc.
- **Colonnes de texte égales** (les visuels ont leurs mises en page dédiées), deux structures par rangée :
  - 2 colonnes : `col-span-5` puis `col-span-5 col-start-8`, cellules 6 et 7 vides.
  - 3 colonnes : trois `col-span-4` égales, gouttière `gap-x-gutter-wide` (`56px`), aucune cellule vide.
- **Au-delà de 3 colonnes,** la ligne passe sous 45 caractères : passe en module uniforme.
- **Lignes de suspension :** les blocs sont alignés par le haut (`items-start`), jamais par la ligne de base. Deux blocs d'une même rangée partagent la même ligne de suspension.
- **Module uniforme** (à partir de 4 colonnes ; Liste d'exemples non-exhaustive : liste, grille d'items identiques, tableau) : exempt de la règle d'arêtes ; répétition courte, jamais de la prose, il a sa propre maille de N items.

# Mise en page et organisation

## Exemples de mises en page à prioriser

### Mise en page bento

- Le titre d'un compartiment utilise `text-t3`, identique partout. La hiérarchie passe par la taille du compartiment, pas par celle du titre.
- **Bento, rectangle plein :** des compartiments rectangulaires pavent toute la boîte, aucun trou. Un compartiment court est complété par un autre dessous.
- Le découpage suit la densité du contenu. Liste d'exemples non-exhaustive : 2 compartiments, 1 scindé en deux… **5 max**.
- **Inscrit dans la grille 12 colonnes,** jusqu'à 2 jeux d'arêtes, gouttière `gap-xs` (`8px`). Les cellules sont identiques ; un compartiment fusionne N cellules (`span N`), donc les compartiments diffèrent en taille. Jamais hors grille.

### Mise en page divisée verticalement

- Deux blocs côte à côte, **toujours en tiers** (`12 / 3`), jamais entre les deux. Selon le format du visuel : portrait → 1/3 visuel (`col-span-4`) + 2/3 contenu (`col-span-8`) ; paysage → 2/3 visuel (`col-span-8`) + 1/3 contenu (`col-span-4`).
- Le visuel entier sur un panneau (`object-contain`), texte et caption dans le compartiment.
- Les deux blocs alignés par le haut (même ligne de suspension).

### Mise en page empilée horizontalement

- Blocs empilés, divisions horizontales. Liste d'exemples non-exhaustive : visuel au-dessus, texte (légende, méta) en dessous.
- Aligné à gauche.

### Mise en page immersive

- Visuel plein cadre : il touche les bords, il est l'environnement. Jamais dans une boîte. Pour une pièce forte (Liste d'exemples non-exhaustive : vidéo, démo, réalisation).
- **Mise en œuvre :** la section sort du conteneur (`relative w-full overflow-hidden`, hors `max-w-content`) ; visuel en `absolute inset-0 h-full w-full object-cover` ; le texte revient sur la grille dans un conteneur interne `max-w-content px-page`.
- **Texte dans la scène :** section en `class="dark"` (encre inversée), aligné à gauche. Scrim obligatoire sous le texte (`absolute inset-0`, `background: var(--scrim-regular)`) + `backdrop-filter: saturate(var(--medium-backdrop-saturation))`.

## Structure des informations

**Responsabilité unique :** chaque information (ou groupe d'informations liées) a son compartiment distinct. Jamais deux idées dans un compartiment ; jamais une idée divisée sur plusieurs.

**Priorisation :** l'ordre de priorité fixe la taille du compartiment ; le plus important prend le plus grand, les suivants décroissent. À tailles égales, la priorité se lit par l'emphase (ton, position). Liste d'exemples non-exhaustive : grand compartiment = l'offre ; moyen = un témoignage ; petits compartiments de même taille = statistiques, chiffres clés.

# Responsive Design

- **Empilement :** sous `lg`, les compartiments passent en une seule colonne, dans l'ordre de priorité (le plus important en premier).
- **Titres fluides :** le clamp est dans le token (`text-t1`, `text-t2`, `text-t3`). N'écris jamais de clamp à la main.
- **Espacements :** les tokens d'espacement basculent seuls à `lg`. N'écris `lg:` que pour les colonnes de grille (`col-span`, `col-start`), jamais pour un espacement ni une taille de texte.

# Espacement

## Tokens d'espacement

| Token         | Mobile | Desktop | Usage                                    |
| ------------- | ------ | ------- | ---------------------------------------- |
| `xs`          | `8px`  | `8px`   | gouttière bento, micro-écart             |
| `s`           | `16px` | `16px`  | écart de texte, padding interne          |
| `m`           | `16px` | `24px`  | écart de groupe                          |
| `l`           | `24px` | `32px`  | padding de compartiment                  |
| `xl`          | `32px` | `48px`  | écart entre blocs                        |
| `2xl`         | `40px` | `64px`  | rythme vertical de section               |
| `page`        | `24px` | `48px`  | marge latérale de page                   |
| `gutter`      | `16px` | `24px`  | gouttière par défaut de la grille        |
| `gutter-wide` | `56px` | `56px`  | gouttière des 3 colonnes de texte égales |

Usage : `gap-l`, `p-xl`, `py-2xl`, `px-page`, `gap-gutter`, `gap-x-gutter-wide`.

## Règles d'Espacements

- **Aucune valeur hors tokens.**

# Typographie

## Tokens de typographie

| Rôle                    | Token       | Taille          | Poids | Interligne |
| ----------------------- | ----------- | --------------- | ----- | ---------- |
| Titre 1                 | `text-h1`   | `40px` à `48px` | 500   | 1.1        |
| Titre 2                 | `text-h2`   | `28px` à `32px` | 500   | 1.2        |
| Titre 3 / Sur-titre     | `text-h3`   | `18px` à `20px` | 500   | 1.2        |
| Sous-titre              | `text-sub`  | `17px` à `18px` | 500   | 1.4        |
| Corps                   | `text-body` | `15px` à `16px` | 400   | 1.4        |
| Légende / label / small | `text-cap`  | `13px` à `14px` | 400   | 1.4        |

Chaque token porte taille, poids, interligne et interlettrage : une seule classe par rôle.

## Règles Typographiques

- **Une valeur par rôle,** réutilisée à chaque occurrence. Aucune taille hors tokens.
- **Écart vertical** (règle applicable uniquement aux éléments de la colonne « Rôle » du tableau « Tokens de typographie ») : entre deux éléments de texte empilés, l'écart au-dessus du texte suivant vaut `mt-xs` si ce texte fait `> 16px`, sinon `mt-s`.
- **Chaque section ouvre sur un Titre 2** (`text-t2`).
- **Pas d'eyebrow :** aucun label au-dessus d'un titre. Exception : un sur-titre explicitement demandé, en style Titre 3 (`text-t3`, balise `h3`).
- **Titre sans `max-width` :** un titre court sur la largeur de son compartiment. Garde-le court (~8 mots) : il tient sur 1 à 2 lignes pleines, sans mot orphelin. N'utilise pas `<br>`.
- **Après un « : »,** le texte qui suit passe à la ligne.
- **Texte courant** (corps, jamais un titre) : 45 à 75 caractères par ligne (`max-width` en `ch`).
- **Aligné à gauche**, drapeau à droite. Jamais justifié.
- **Pas de casse majuscule**, sauf demande explicite du consultant.
- **Pas d'italique**, sauf demande explicite du consultant.
- **Pas de césures** (`hyphens: none`).

# Police

- **SF Pro** = police par défaut. Optique par rôle : Display pour les titres, Text pour le corps.
- **JetBrains Mono** : seulement pour afficher du code.

# Couleur

## Thème

– **Toujours** : thème clair par défaut
– **Sur demande explicite** : ajout d'un thème sombre. Utilise les tokens du `.dark`

## Texte

Teintes de texte par défaut avant de choisir une palette, 3 niveaux d'emphase :

| Rôle                              | Token        | Thème   |
| --------------------------------- | ------------ | ------- |
| primaire — titres + emphase       | `text-ink-1` | `:root` |
| primaire — titres + emphase       | `text-ink-1` | `.dark` |
| secondaire — corps                | `text-ink-2` | `:root` |
| secondaire — corps                | `text-ink-2` | `.dark` |
| tertiaire — légende, label, small | `text-ink-3` | `:root` |
| tertiaire — légende, label, small | `text-ink-3` | `.dark` |

## Page

- **Fond primaire** `bg-surface-1` (blanc) ; **fond secondaire** `bg-surface-2` (`#f8fafd`).
- **Alternance :** le hero a son traitement propre ; les sections suivantes alternent `bg-surface-1` puis `bg-surface-2`, en boucle (hero, primaire, secondaire, primaire, secondaire…).
- **Fond sombre (inversé) :** `class="dark"` sur la section ; encre et surfaces basculent (mode shadcn).

# Profondeur

Échelle d'ombres (élévation), tokens du design-system :

- **`shadow-xs`** : relief minimal, fait office de bordure.
- **`shadow-s`** : box par défaut.
- **`shadow-m`** : élément focal au premier plan (visuel, offre).
- **`shadow-l`** : overlay (modale, pop-over).

# Rayons

| Token           | Valeur   | Usage                    |
| --------------- | -------- | ------------------------ |
| `--radius-xs`   | `2px`    | micro-rayon              |
| `--radius-sm`   | `4px`    | rayon serré              |
| `--radius-md`   | `8px`    | rayon par défaut         |
| `--radius-lg`   | `12px`   | compartiment             |
| `--radius-xl`   | `16px`   | grand compartiment       |
| `--radius-2xl`  | `24px`   | bloc focal               |
| `--radius-full` | `9999px` | pastille, pilule, avatar |

- **Consomme l'échelle via les classes rounded-\***
- **N'applique aucun rayon hors token sur un élément parent **
- **Applique un rayon calculé (hors token) sur les éléments enfant** : calcule la concentricité avec son parent avec la formule calc(var(--radius-lg) - var(--space-s))
- **Garde-fou** : Jamais de fractionnage. N'applique aucun coefficient au rayon d'un enfant. Le coefficient casse la concentricité.

# Espaces blancs

- **Asymétrique :** le haut diffère du bas, le latéral diffère du vertical.

# Éléments décoratifs

- **SVG** : pas de décorations ni d'icônes « handmade » par l'IA. Librairie disponible dans `/librairies.md`.
- **Visuels** : alignés sur la grille comme tout autre contenu (sauf en mise en page immersive).
- **Séparateurs** : Utilise le composant `<Separator />` (separator.jsx) — `1px`, couleur `separator` (foreground à 15%, inversé en `.dark`). Seulement là où rien d'autre ne sépare déjà (Liste d'exemples non-exhaustive : sous un visuel, un tableau). Espacement : `mt-xs` (8px) au-dessus, comme un groupe de titres.
