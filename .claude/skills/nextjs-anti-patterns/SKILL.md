---
name: nextjs-anti-patterns
description: Règles fondatrices Next.js (App Router, JavaScript) pour landing pages, en 6 socles sous forme d'arbres de décision (SI / SINON). À utiliser pour créer ou relire toute page Next.js. Orienté frontière serveur/client et performance. Détails d'API délégués à la doc livrée.
---

# Socles Next.js — arbres de décision

7 socles. On suit les SI / SINON, on n'interprète pas.
Ces socles tranchent le jugement — où poser la frontière client/serveur, où vit la donnée. Ce que le framework impose (un hook force `'use client'`, un import serveur ne va pas dans un fichier client) n'est pas un choix : applique-le.
Détails d'API et noms exacts : doc livrée dans `node_modules/next/dist/docs/`.

## 1. Frontière de rendu

`'use client'` sert à AGIR (interactivité, navigateur), jamais à LIRE.

```
SI le composant doit agir dans le navigateur → Client Component, sur la feuille la plus basse qui en a besoin.
SINON                                        → Server Component (défaut).
```

Lire une donnée ne justifie pas le client : si elle est accessible côté serveur, lis-la côté serveur.

Tout fichier qui agit dans le navigateur est un Client Component : il déclare lui-même `'use client'`, sans compter sur le parent pour l'hériter. Chaque composant reste ainsi autonome, réutilisable même depuis le serveur.

Composition — garder un composant côté serveur : passe-le en `children` depuis un parent serveur. L'importer dans un composant client le bascule côté client. Un parent qui ne deviendrait client que pour héberger un enfant interactif : ne le bascule pas — garde-le serveur, passe l'interactif en `children`.

```js
// Mauvais — ServerComponent devient client
// ClientComponent.js
"use client";
import ServerComponent from "./ServerComponent";
export default function ClientComponent() {
  return (
    <div>
      <ServerComponent />
    </div>
  );
}
```

```js
// Correct — ServerComponent reste serveur
// ParentServerComponent.js  (Server Component)
import ClientComponent from "./ClientComponent";
import ServerComponent from "./ServerComponent";
export default function ParentServerComponent() {
  return (
    <ClientComponent>
      <ServerComponent />
    </ClientComponent>
  );
}
```

## 2. Routage

```
SI tu poses un lien interne dans le contenu          → utilise <Link>.
SINON SI le lien pointe hors du site (externe)       → utilise <a> natif.
SINON SI le serveur doit rediriger l'utilisateur     → utilise redirect().
SINON SI la navigation part d'un événement client    → utilise useRouter().push()  [composant client requis].
SINON tu définis le comportement d'un segment        → crée le fichier spécial Next correspondant
                                                        (nom exact : consulte la doc livrée).
```

## 3. Données

```
SI aucune donnée à charger                  → fin.
SINON SI une seule source                   → charge dans un Server Component async (await), jamais via un hook.
SINON (plusieurs sources indépendantes)     → charge-les en parallèle (Promise.all), Server Component async, jamais via un hook.
```

Cache / revalidation : dépend de la version → consulte la doc livrée.

Exemple — plusieurs sources indépendantes :

```js
// Mauvais — chargées en série (chacune attend la précédente pour rien)
export default async function Page() {
  const a = await getSourceA();
  const b = await getSourceB();
  const c = await getSourceC();
  return <div>...</div>;
}
```

```js
// Correct — lancées en parallèle
export default async function Page() {
  const [a, b, c] = await Promise.all([
    getSourceA(),
    getSourceB(),
    getSourceC(),
  ]);
  return <div>...</div>;
}
```

## 4. Composants intégrés de Next

Un composant Next intégré ne se justifie que s'il améliore la performance perçue — LCP, CLS, ou JS livré. Sinon, le natif suffit.

```
SI l'élément intégré réduit le LCP, le CLS ou le JS livré
   → utilise le composant Next intégré.
SINON
   → utilise l'élément HTML natif.
```

**`next/image` — props (Next 16).** Un intégré ne tient sa promesse perf que si ses prérequis sont remplis.

Required (sinon erreur ou décalage de mise en page) :

- `src` ; `alt` (image décorative → `alt=""`).
- dimensions :
  SI l'image remplit son parent → `fill` ; le parent porte position: relative|absolute|fixed. Pas de width/height.
  SINON → `width` + `height` en px (réservent le ratio, évitent le CLS).

Required pour la perf :

- `sizes` — dès que `fill` ou image responsive. Valeur = largeur d'affichage réelle :
  SI l'image occupe une fraction connue du viewport (colonne, grille) → déclare-la par breakpoint (ex : "(min-width: 64rem) 33vw, 100vw").
  SINON → "100vw".
  Absent → srcset dégradé (1x/2x) + image surdimensionnée. Jamais sous la largeur réelle : servie plus étroite que son rendu, l'image est floue.
- chargement :
  SI l'image est le LCP / au-dessus de la ligne de flottaison (hero) → loading="eager" + fetchPriority="high".
  SINON → loading="lazy" (défaut, ne pas surcharger).
  (`priority` déprécié depuis Next 16 → `preload` ; pour le LCP, eager + fetchPriority priment.)

Optionnels — seulement sur besoin réel (#8) :

- `quality` (défaut 75) : ne monte que sur perte visible.
- `placeholder="blur"` + `blurDataURL` : anti-flash au chargement (auto en import statique).
- `onLoad` / `onError` : fonctions → forcent un Client Component (socle 1). Proscrits dans un composant serveur.

Autres props (`loader`, `unoptimized`, `overrideSrc`, `decoding`) → doc livrée. `onLoadingComplete` est déprécié.

**Vidéo — natif (aucune primitive Next).**

```
SI source externe (YouTube, Vimeo) → <iframe> dans un Server Component, sous Suspense.
SINON                              → <video> natif.
```

`<video>` :

- `autoPlay` → `muted` + `playsInline`.
- `controls` → `preload="none"`.
- `poster` (image, règles next/image) :
  - décorative (`autoPlay`) → 1re frame de la vidéo.
  - cliquable / VSL (`controls`) → visuel fourni.
- contenu de repli dans la balise.
- piste parlée → `<track>` `.vtt`. Sinon → aucun `<track>`.
- source compressée, servie via CDN.

## 5. Mutations & serveur

```
SI tu écris / modifies des données → utilise une Server Action (jamais un fetch client vers une route maison).
```

Route API (`route.js`) :

```
SI elle sert un consommateur externe (webhook, API publique)  → autorisée.
SINON (consommée par ta propre page)                          → interdite : lis les données directement dans le Server Component.
```

## 6. État

`useState` ne sert qu'à mémoriser une interaction utilisateur. Ni pour calculer, ni pour des données serveur.

```
SI la valeur se déduit d'autres valeurs / props   → calcule-la directement, pas d'état dérivé (mémoïse seulement si le coût est réel).
SINON SI la valeur vient du serveur               → charge-la en Server Component (socle 3).
SINON (état né d'une interaction utilisateur)     → useState, dans une feuille client.
```

## 7. Provenance du contenu

Le contenu rédigé descend en props depuis la page ; un composant ne va jamais le chercher lui-même. C'est ce qui rend une page duplicable : pour une autre campagne, on change le contenu, pas les composants.

```
SI le contenu est rédigé (connu avant l'exécution)
   → la page le passe en props ; le composant le reçoit, il ne l'importe pas.
SINON (le contenu est inconnu avant l'exécution)
   → la section serveur qui l'affiche le charge elle-même (via lib/), isolée sous Suspense.
```

Seule cette section est dynamique ; le reste de la page reste statique. Ne rends jamais toute la page dynamique (`force-dynamic`) pour une seule section. La donnée passe par `lib/` : les feuilles restent présentationnelles (`methode` #3).
