# Benchmark - minotaures-de-martigny

Preuves de l'effet des decisions de frontiere serveur/client. Une seule route : `/` (`app/page.js`).
Signal de pilotage = niveau build (deterministe, variance nulle). Lighthouse = controle occasionnel, non pilote.

## Contexte

| Champ             | Valeur                         |
| ----------------- | ------------------------------ |
| Date baseline     | 2026-07-04                     |
| Commit de depart  | 3a794e3                        |
| next              | 16.2.7 (Turbopack)             |
| react / react-dom | 19.2.4                         |
| React Compiler    | active (`reactCompiler: true`) |
| Lint / format     | biome 2.2.0                    |

## Methode de mesure (sources deterministes)

| Metrique          | Source exacte                                                                      |
| ----------------- | ---------------------------------------------------------------------------------- |
| Mode de rendu     | sortie `next build`                                                                |
| First Load JS     | scripts referencies dans `.next/server/app/index.html`, tailles reelles des chunks |
| First Load CSS    | idem, fichiers `.css`                                                              |
| Payload RSC       | `.next/server/app/index.rsc`                                                       |
| HTML prerendu     | `.next/server/app/index.html`                                                      |
| Composants client | `.next/server/app/page_client-reference-manifest.js` (cles `clientModules`)        |
| Correctness       | build exit 0 + parite de rendu                                                     |

Protocole : un seul changement de frontiere par cycle, re-snapshot, diff. On garde si un signal primaire s'ameliore a parite de correctness, sinon on annule.

## Snapshot 00 - baseline

| Metrique                      | raw                      | gzip     | Note                            |
| ----------------------------- | ------------------------ | -------- | ------------------------------- |
| Mode de rendu route `/`       | Static                   | -        | prerendu                        |
| First Load JS                 | 686.4 Ko                 | 206.0 Ko | 8 chunks                        |
| First Load CSS                | 55.4 Ko                  | 10.9 Ko  | 1 fichier                       |
| Payload RSC (`index.rsc`)     | 70.9 Ko                  | 10.1 Ko  | flight prerendu                 |
| HTML prerendu                 | 147.7 Ko                 | 20.0 Ko  | -                               |
| Composants client (route `/`) | 13 modules               | -        | 4 app + 9 vendor (runtime next) |
| Correctness (hard gate)       | build exit 0             | -        | OK                              |
| Lint biome (info)             | 34 erreurs / 16 warnings | -        | code pre-format, non corrige    |

### Detail First Load JS (8 chunks)

| Chunk                      | raw (Ko) | gzip (Ko) |
| -------------------------- | -------- | --------- |
| 2cya-h6pss2j9.js           | 222.0    | 69.3      |
| 0cbr67yte101v.js           | 191.6    | 47.9      |
| 0cz1d0mv5g_q7.js           | 110.0    | 38.5      |
| 1lrqw21orw4h-.js           | 74.0     | 25.2      |
| 14mumt5_n0xhi.js           | 56.4     | 13.5      |
| 3ll07n217cgxf.js           | 21.9     | 7.3       |
| turbopack-3m5yhtazz0p8x.js | 10.3     | 4.0       |
| 1d4h-sglyo8ft.js           | 0.3      | 0.2       |

### Surface client (route `/`) - les composants app a travailler

| Composant client (app) | Fichier                                    |
| ---------------------- | ------------------------------------------ |
| marquee                | `components/1.custom/marquee.jsx`          |
| sectionPlayers         | `components/2.sections/sectionPlayers.jsx` |
| immersiveScroll        | `components/1.custom/immersiveScroll.jsx`  |
| CTABar                 | `components/1.custom/CTABar.jsx`           |

Les 9 autres modules client sont le runtime de Next (layout-router, image-component, error-boundary, etc.), presents dans toute app et non reductibles ici.

## Runtime (secondaire)

Next 16 n'emet aucun repere d'hydratation exploitable, et sans throttling CPU les longtasks sont a ~0 en headless (mesure non discriminante a ce stade). Repere grossier de navigation, mediane sur 5 chargements : domInteractive ~42.8 ms, load ~68.7 ms.

A cabler quand un changement demandera une preuve runtime : harnais React Profiler (instrumentation temporaire) ou throttling CPU pour rendre le cout d'hydratation mesurable. Le signal de pilotage reste le niveau build.

## Journal des decisions a impact

Une ligne uniquement si le delta est reel. Les patterns consolides seront ecrits a la fin (destination : `sandbox-next`).

| #   | Date | Decision                    | Signal primaire vise | Delta mesure (avant -> apres) | Verdict | Pattern candidat |
| --- | ---- | --------------------------- | -------------------- | ----------------------------- | ------- | ---------------- |
| -   | -    | (baseline, aucune decision) | -                    | -                             | -       | -                |
