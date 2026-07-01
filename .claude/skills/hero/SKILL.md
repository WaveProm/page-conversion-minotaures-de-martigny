---
name: hero
description: Skill de conception du hero immersif d'une page de conversion WaveProm : premier écran plein cadre, visuel de fond. Objectifs : Imposer une première impression maximale et pousser au scroll vers l'offre. Registre : cinématique, gigantesque, hiérarchisé, autoritaire. À charger dès qu'on conçoit ou review le hero d'une page de conversion.
---

# Hero

## Périmètre

Mise en page statique de l'interface du hero d'une page de conversion.

## Hors périmètre

Tout ce qui n'est pas défini dans « Périmètre ».

## Règles couvertes

<!-- à remplir -->

# Mise en page et organisation

- **Utilise une grille de 12 colonnes** : `grid grid-cols-12`
- **Conteneur :** le hero a son contenu aligné à gauche, marge latérale `page`.
- **Gouttière :** `gap-x-gutter`
- **Alignement :** [&>*]:col-start-1 sur le conteneur
- **Col-span** `enfants col-span-6` ; H1 exmpté

# Hiérarchie

**Du + haut au + bas sur Y** :

1. H1
2. H2
3. Éléments phares de l'offre
4. Preuve sociale
5. Marquee de logos
6. Appel à l'action

# Immersivité

- La section Hero doit avoir un fond #000 (derrière la vidéo). Sinon un reload provoque un flash.
- `min-h-vh`
- Utilise le composant `media.jsx`.
- Applique le visuel de fond en `wide: "aspect-wide"` + `object-cover`
- Applique un scrim par dessus le visuel :

| Token             | Cas d'usage                 |
| ----------------- | --------------------------- |
| `--scrim-thin`    | Visuel à luminosité basse   |
| `--scrim-regular` | Visuel à luminosité moyenne |
| `--scrim-thick`   | Visuel à luminosité haute   |

# Contrast

Appliquer les tokens .dark pour les textes. Vise le contrast WCAG Niveau AAA

# H1

Élément le plus important du Hero. C'est la proposition de valeur de l'offre.
Applique le "Gigantisme". C'est l'élément textuelle le + grand du Hero ET de la page.

- `col-span-12`
- Équilibré sur deux lignes sur desktop` text-balance`
- `Tracking-tight`
- Jamais de `line-clamp`

# H2

Sous-titre : éléments complémentaires de la proposition de valeur.

- Jamais de `line-clamp`

# Éléments phares de l'offre

Garanties, promotions, éléments différenciants, à placer dans une seule carte `frostedCard.jsx`

# Preuve sociale

- Intègre le composant `widgetGoogleHero.jsx`, si avis Google
- Chiffres clés si fournis

# Marquee de logos

- Obligatoire, utiliser le composant `marquee.jsx`
- Applique `brightness-0 invert opacity-100`
  Interdits :
- Stop au hover
- Liens sur les logos

# Appel à l'action

- Primaire : contraste maximale
- Secondaire : `variante"outline"`, fond glassmorphic (spécifier)
