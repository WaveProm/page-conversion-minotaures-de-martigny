---
name: motion-review
description: Procédure d'audit d'un code d'animation d'interface WaveProm. À utiliser pour relire ou réviser toute animation UI existante : transition, courbe, durée, hover, apparition de panneau, modal, drawer, toast. Détecte les violations et rend un tableau Avant, Après, Pourquoi. Ne contient aucune valeur de durée ni de courbe : renvoie aux règles de motion2.
---

# motion-review

## Périmètre

**Rôle :** auditer un code d'animation UI existant et produire un rapport corrigeable.
**Aucune valeur ici :** toute durée, courbe ou seuil se trouve dans motion2 ; chaque correction cite la section motion2 qui la fonde.

## Porte : faut-il animer ?

**Trancher l'existence avant d'auditer :** avant d'auditer une animation, décider de son existence selon sa fréquence d'apparition.
**Présenter en tableau :** rendre la décision dans un tableau à deux colonnes Fréquence | Décision.

| Fréquence | Décision |
| --- | --- |
| Cent fois par jour et plus (raccourci clavier, bascule de command palette) | Aucune animation, retirer. |
| Dizaines de fois par jour (hover, navigation de liste) | Retirer ou réduire fortement. |
| Occasionnel (modal, drawer, toast) | Animation autorisée ; valeurs dans motion2. |
| Rare ou première fois (onboarding, retour, célébration) | Animation autorisée. |

## Checklist d'audit

**Rendre en tableau :** présenter l'audit dans un tableau à trois colonnes Problème détecté | Correction | Règle motion2.

Liste d'exemples non-exhaustive :

| Problème détecté | Correction | Règle motion2 |
| --- | --- | --- |
| `transition: all` | Lister les propriétés exactes à animer. | motion2 § Performance |
| Scale d'entrée nul | Partir d'un scale supérieur ou égal au seuil avec opacité nulle. | motion2 § Ancrage et empilement |
| `ease-in` sur un élément UI | Choisir la courbe selon l'arbre. | motion2 § Courbes |
| Origine générique ou centre sur un panneau ancré | Fixer l'origine sur le déclencheur via la variable de l'overlay. | motion2 § Ancrage et empilement |
| Modale sans origine | Animer depuis le centre. | motion2 § Ancrage et empilement |
| Panneau sans empilement | Appliquer le token d'empilement du rôle. | motion2 § Ancrage et empilement |
| Animation sur action clavier ou hover de choix répété | Retirer, garder le seul retour d'état (focus). | motion2 § Courbes |
| Animation hover sans media query | Ajouter `@media (hover: hover) and (pointer: fine)`. | motion2 § Courbes |
| Keyframes sur un composant réversible | Remplacer par une transition CSS. | motion2 § Performance |
| Animation d'une propriété de layout | N'animer que `transform` et `opacity`. | motion2 § Performance |
| Même vitesse à l'entrée et à la sortie | Rendre la sortie plus courte que l'entrée. | motion2 § Durées |
| Transform 3D sans contexte | Déclarer `transform-style: preserve-3d`. | motion2 § Performance |
| Pattern `useEffect` ou `data-mounted` pour l'apparition | Remplacer par `@starting-style`. | motion2 § Performance |
| Durée choisie au jugé | Calculer l'index par la formule. | motion2 § Durées |

## Format de sortie obligatoire

**Tableau à trois colonnes :** rendre le rapport dans un tableau Avant | Après | Pourquoi ; ne jamais lister "Avant :" puis "Après :" sur des lignes séparées.
**Colonne Pourquoi :** citer la règle motion2 appliquée, jamais une justification esthétique.

Liste d'exemples non-exhaustive :

| Avant | Après | Pourquoi |
| --- | --- | --- |
| `transition: all` sur un drawer | `transition: transform, opacity` sur le drawer | motion2 § Performance : n'animer que `transform` et `opacity`. |
| Hover animé sans garde | Hover animé sous `@media (hover: hover) and (pointer: fine)` | motion2 § Courbes : garder le pointeur fin. |
