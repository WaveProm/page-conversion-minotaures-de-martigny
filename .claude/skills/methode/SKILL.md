---
name: methode
description: Méthode de travail et discipline de code, indépendantes du framework. À utiliser pour toute tâche de code. Habitudes générales de qualité et d'architecture, pas spécifiques à Next.js.
---

# Méthode de travail — discipline de code

Règles générales, valables quel que soit le framework. Chaque ligne est un ordre.

## 1. Données : observer avant de coder

Inspecte la vraie forme de toute donnée externe (API, service tiers) avant d'écrire le code. N'invente jamais les noms de champs ni la structure d'une réponse.

## 2. Simplicité et abstraction (KISS, YAGNI, DRY)

Règle un problème uniquement quand tu y es confronté, jamais avant qu'il existe.

Boussole : minimise le coût total sur la durée de vie (construire + changer + lire + exécuter). Quand KISS, YAGNI et DRY se contredisent, tranche par cette boussole.

**La boucle. Applique-la à toute tâche. Séquence dans l'ordre :**

1. Écris la version la plus simple qui produit le résultat demandé.
2. Teste, dans l'ordre, et arrête-toi au premier échec :
   - Compile : le build passe.
   - Tourne sans erreur : aucune erreur runtime, serveur ou client.
   - Se comporte comme prévu :
     - Logique (`lib/`, fonction) : un test unitaire rouge puis vert. Déclenche le skill `test-driven-development`.
     - Rendu serveur, contenu (page, composant serveur) : assertion programmatique sur le HTML servi (`curl`, inspection).
     - Visuel et interactions ressenties : laisse-les au consultant. Ne pilote pas de navigateur, n'ouvre aucune capture. Tu ne vois pas ; le goût appartient au consultant.
3. Test au vert : livre. Test au rouge : reviens en 1 avec le minimum pour le faire passer.

Compiler n'est jamais une preuve de comportement. Test au rouge que tu ne comprends pas : déclenche le skill `systematic-debugging` et trouve la cause racine avant tout correctif.

YAGNI vit dans la boucle : n'écris que ce qu'un test exige. Aucun test ne l'exige : ne l'écris pas. N'abstrais jamais pour réduire ton propre effort de frappe ou de lecture ; un déclencheur d'abstraction est un fait mesurable. (Liste d'exemples non-exhaustive : un test rouge, une répétition de la même connaissance ≥ 3, une lenteur constatée.)

**Avant d'abstraire : déroule, puis compte.**

L'abstraction n'est pas un réflexe. Avant de créer un composant générique, un `variant`, un `prop` de paramétrage ou une fonction partagée, fais deux passes.

**1. Déroule la solution.**

Une solution structurante ne se choisit pas sur le cas présent. Pose ta solution, puis demande à chaque tour : au cas suivant, quel problème crée-t-elle ? Nomme la solution de ce problème, recommence.

| Au bout de la chaîne                                            | Diagnostic                          | Directive                   |
| --------------------------------------------------------------- | ----------------------------------- | --------------------------- |
| tu reviens à un état déjà disponible au départ                  | la solution de départ était inutile | prends cet état directement |
| le compte (`props`, conditionnels, états) grossit à chaque tour | mauvais axe                         | change d'approche           |

Chaîne réelle : `carte à 1 style` → `variant` → (N marques) explosion de variants → `variant` paramétrable → `= className`. Tu reviens à `className`, disponible dès le départ : prends-le d'emblée.

**2. Compte le Nᵉ cas.** Projette le 3ᵉ cas d'usage. Compte les `props` et les conditionnels à ajouter au composant pour le supporter :

| Au 3ᵉ cas, le composant                         | Diagnostic                      | Directive                                                                                              |
| ----------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| gagne `≥ 1` prop ou `≥ 1` conditionnel par cas  | `O(N)` : abstraction prématurée | N'abstrais pas. Garde le composant fixe ; la variation vit chez l'appelant (`className`, composition). |
| ne gagne rien, la variation vit chez l'appelant | `O(1)` : abstraction saine      | Abstrais.                                                                                              |

Le critère est un compte, jamais un jugement sur « simple » ou « compliqué ».

Exemple (React, plusieurs marques) :

```jsx
// AXE ABSTRACTION : compte ce qui grossit dans Button
<Button variant="acme" />     // 1 variant
<Button variant="globex" />   // 2 variants ; +1 par marque
// une marque veut un autre radius -> +1 prop + 1 conditionnel DANS Button
// Résultat : O(N). Button grossit avec chaque marque.

// AXE OUVERT : compte ce qui grossit dans Button
<Button className="bg-acme rounded-lg" />      // Button inchangé
<Button className="bg-globex rounded-full" />  // Button inchangé ; cas N : inchangé
// Résultat : O(1). Button ne grossit jamais.
```

**Signature de la mauvaise abstraction. Arrête-toi à l'étape 4 :**

1. Tu vois de la duplication.
2. Tu l'extrais en composant ou fonction nommé.
3. Un nouveau cas presque identique arrive.
4. Tu ajoutes `1 prop` + `1 conditionnel` pour le gérer.
5. Retour à 3.

Chaque tour ajoute `1 prop` + `1 conditionnel`. Dès que tu écris le conditionnel de l'étape 4, tu es dans la mauvaise abstraction.

**Défaire une abstraction héritée (paramètres + conditionnels) :**

1. Dans chaque appelant, garde le sous-ensemble du code que sélectionnent ses paramètres.
2. Inline ce sous-ensemble dans l'appelant ; supprime les branches qu'il n'exécute pas.

La duplication assumée coûte moins cher que la mauvaise abstraction.

**Exemple complet d'une mauvaise abstraction défaite :**

Mauvais exemple. Un `Media` unique qui devine le type à l'exécution et branche :

```jsx
import Image from "next/image";
import { cn } from "@/lib/utils";
import { isVideo } from "@/lib/media";

const RATIO = {
  portrait: "aspect-portrait",
  vertical: "aspect-vertical",
  wide: "aspect-wide",
  square: "aspect-square",
};

const MediaVideo = ({ source }) => (
  <video
    src={source}
    autoPlay
    loop
    muted
    playsInline
    className="h-full w-full object-cover"
  />
);

const MediaImage = ({ source, alt, sizes, priority }) => {
  const loading = priority ? "eager" : "lazy";
  const fetchPriority = priority ? "high" : "auto";
  return (
    <Image
      src={source}
      alt={alt}
      fill
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      className="object-cover"
    />
  );
};

export const LetterboxBars = () => (
  <>
    <div
      data-edge="top"
      className="letterbox-bar absolute inset-x-0 top-0 h-(--letterbox-bar) bg-black"
    />
    <div
      data-edge="bottom"
      className="letterbox-bar absolute inset-x-0 bottom-0 h-(--letterbox-bar) bg-black"
    />
  </>
);

const Media = ({
  source,
  alt = "",
  mediaType,
  ratio = "wide",
  letterbox = false,
  sizes = "100vw",
  priority = false,
  className,
}) => {
  const ratioClass = letterbox ? "aspect-wide" : RATIO[ratio];
  return (
    <div className={cn("relative overflow-hidden", ratioClass, className)}>
      {isVideo(source, mediaType) ? (
        <MediaVideo source={source} />
      ) : (
        <MediaImage
          source={source}
          alt={alt}
          sizes={sizes}
          priority={priority}
        />
      )}
      {letterbox ? <LetterboxBars /> : null}
    </div>
  );
};

export default Media;
```

Bon exemple. Deux composants explicites, chacun ses props :

```jsx
import Image from "next/image";
import { cn } from "@/lib/utils";

const RATIO = {
  square: "aspect-square",
  portrait: "aspect-portrait",
  vertical: "aspect-vertical",
  wide: "aspect-wide",
};

export const MediaVideo = ({ src, ratio = "wide", className }) => (
  <div className={cn("relative overflow-hidden", RATIO[ratio], className)}>
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className="h-full w-full object-cover"
    />
  </div>
);

export const MediaStatic = ({
  src,
  alt = "",
  ratio = "wide",
  sizes = "100vw",
  priority = false,
  className,
}) => (
  <div className={cn("relative overflow-hidden", RATIO[ratio], className)}>
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className="object-cover"
    />
  </div>
);
```

Liste des gains :

- Responsabilité unique appliquée
- Condition supprimée
- Paramètres de configuration supprimés
- Props propres au composant
- Helper partagé supprimé
- ClassName paramétrable

**Choisis le régime selon la portée :**

- Portée locale et réversible : abstrais uniquement si le bénéfice net dépasse le coût.
- Portée large ou difficilement réversible : conçois la structure en amont, couvre-la de tests avant de figer, signale la décision (informe le consultant ; ce n'est pas un feu vert bloquant). N'attends pas la 3ᵉ répétition ; le coût d'échec est trop élevé.

**Portée :**

| Portée                          | Définition                                                                                                                 | Exemples                                                                                                                                                                                                    | Directive                                                               |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Locale, réversible              | Revenir en arrière touche un seul endroit ; un échec n'impacte qu'une page                                                 | Liste d'exemples non-exhaustive : un composant, un bout de copy, une mise en page, une fonction interne                                                                                                     | Corrige au plus simple. Duplique jusqu'à la règle de trois.             |
| Large, difficilement réversible | Revenir en arrière touche de nombreux appelants ou une interface exposée ; un échec impacte plusieurs pages ou des clients | Liste d'exemples non-exhaustive : un format de données lu par plusieurs pages, le contrat d'un composant utilisé partout, un schéma partagé, une structure de dossiers que des non-devs ou l'IA vont suivre | Conçois en amont. Couvre par tests avant de figer. Signale la décision. |

**Bénéfice net :**

| Côté     | Ce qui compte                                                                                                                                                                                            |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bénéfice | temps de maintenance gagné (selon la probabilité du besoin et le nombre de répétitions), latence réduite, rendu rapide, expérience utilisateur, fiabilité                                                |
| Coût     | indirection, charge cognitive, contexte, friction de maintenance (endroits à toucher pour un changement), coût d'échec (ce qui casse et qui en pâtit : agence, visiteurs des pages, clients de l'agence) |

**DRY, factoriser une répétition :**

| Situation                                            | Directive                                                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Même connaissance métier exprimée à 2 endroits       | Tolère. Extrais une source unique à la 3ᵉ occurrence.                                                                     |
| Deux blocs se ressemblent par hasard, sens différent | Ne fusionne pas. Une ressemblance accidentelle n'est pas une duplication.                                                 |
| Abstraction envisagée pour supprimer une duplication | Vérifie que c'est la même connaissance, pas la même syntaxe. Une mauvaise abstraction coûte plus cher que la duplication. |

## 3. Architecture

Applique les principes Presentational / Container, Separation of Concerns et Dependency Inversion :

- Un composant ne fait qu'afficher les variables qu'on lui passe.
- Toute la logique vit dans `lib/`, même d'une seule ligne.
- La config de présentation (table prop → classe, constante d'affichage) reste en tête du composant ; elle sort dans `<composant>.config.js`, colocé, dès qu'elle sert ≥ 2 composants.
- Le code dépend de ces fonctions (abstractions), jamais de leur implémentation.

## 4. Fonctions

Une fonction fait une seule chose et tient sur un écran. Si elle dépasse, découpe-la.

## 5. Flux de contrôle plat (guard clauses + fail fast)

- Sors tôt sur les cas invalides attendus (guard clause / early return, sans `else`).
- Sur un état impossible, échoue fort et tôt (fail fast : `throw` plutôt que continuer avec une valeur douteuse) — repère le bug sans l'empiler.
- Maximum 3 niveaux d'indentation.

## 6. Good taste (Linus)

Élimine les cas particuliers en repensant la structure, plutôt qu'en empilant des `if` spéciaux.

## 7. Ternaires

Préfère un ternaire pour un choix simple ; ne les enchaîne jamais.

## 8. Nommage & conventions

- Code en anglais idiomatique ; commentaires en français.
- Un nom décrit l'action ou le rôle de l'élément. Pas d'abréviations obscures ni de noms génériques.
- Pas d'emoji (dans le code comme dans les textes affichés).

## 9. Déterminisme : flou aux frontières, cœur déterministe (Functional Core / Imperative Shell)

- Parse et valide toute donnée externe vers une forme sûre à la frontière, dans `lib/`, avant qu'elle n'atteigne le cœur — « parse, don't validate ».
- Le cœur (logique métier) est déterministe : même entrée = même sortie. N'y appelle aucune source non déterministe — injecte-les depuis la frontière.
