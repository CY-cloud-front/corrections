# Cloud Front · corrections

Corrections des exercices et des TP du cours de développement front.

## Jour 1 · Composants, Web Components et Lit

| Dossier | Contenu |
| --- | --- |
| [`j1/exercice-count-down`](j1/exercice-count-down) | Exercice du compte à rebours, en Web Component natif |
| [`j1/exercice-message-input`](j1/exercice-message-input) | Exercice message-input, en Lit et en natif |
| [`j1/tp-entrainement`](j1/tp-entrainement) | TP d'entraînement : le mini lecteur de musique, en natif et en Lit |

## Jour 2 · Frameworks

Le TP évolutif : un tableau Kanban, étape par étape, dans les trois frameworks.

| Dossier | Contenu |
| --- | --- |
| [`j2/tp-kanban/react`](j2/tp-kanban/react) | Le TP Kanban en React |
| [`j2/tp-kanban/vue`](j2/tp-kanban/vue) | Le TP Kanban en Vue |
| [`j2/tp-kanban/angular`](j2/tp-kanban/angular) | Le TP Kanban en Angular |
| [`j2/tp-kanban/lit`](j2/tp-kanban/lit) | Le TP Kanban en Lit, en plus des trois frameworks |

Chaque étape est publiée au fur et à mesure, avec un commit par étape et par framework : l'historique Git permet de voir ce qui change d'une étape à l'autre. Les bonus sont corrigés à la fin, dans des commits « bonus » à part : la dernière version est le projet complet.

## Jour 3 · Construire une app

La mini app : un Pokédex qui lit l'API publique [PokéAPI](https://pokeapi.co), avec des routes, un store et un déploiement sur GitHub Pages. Chacun la fait dans un seul framework, au choix.

| Dossier | Contenu |
| --- | --- |
| [`j3/pokedex/react`](j3/pokedex/react) | Le Pokédex en React, avec React Router et Zustand |
| [`j3/pokedex/vue`](j3/pokedex/vue) | Le Pokédex en Vue, avec Vue Router et Pinia |
| [`j3/pokedex/angular`](j3/pokedex/angular) | Le Pokédex en Angular, avec son router et un service |
| [`j3/pokedex/lit`](j3/pokedex/lit) | Le Pokédex en Lit, avec @lit-labs/router et @lit/task |

Comme au J2, il y a un commit par étape et par framework, puis les bonus dans des commits à part.

Bonus de l'étape 0 : husky lance lint-staged, qui passe Prettier sur les fichiers du commit. Dans le repo d'un étudiant, le projet est à la racine et le hook s'installe tout seul avec `npm install`. Ici, les quatre projets sont dans des sous-dossiers d'un même repo : husky ne trouve pas `.git` (il l'affiche pendant `npm install`) et le hook ne s'active pas.

Les quatre versions sont en ligne, construites à chaque push sur `main` par `.github/workflows/pages.yml` : <https://cy-cloud-front.github.io/corrections/>.

## Jour 4 · CSS et responsive

Le fil rouge : habiller Bobine, un catalogue des films du studio Ghibli déjà écrit en React mais sans CSS, puis le rendre responsive.

| Dossier | Contenu |
| --- | --- |
| [`j4/tp-bobine`](j4/tp-bobine) | Le TP Bobine, en 8 étapes |

Un commit par étape, puis les bonus dans des commits à part. Les styles sont dans les fichiers `.css` du projet, le JSX n'est modifié qu'à l'étape 8 (l'image de la fiche), et `index.html` à l'étape 7.

## Lancer une correction

Les dossiers avec un `package.json` utilisent Vite :

```sh
cd j1/tp-entrainement
npm install
npm run dev
```

Pour Angular, la commande est `npm start` au lieu de `npm run dev`.

Le compte à rebours n'a pas besoin d'installation : ouvrez `index.html` avec un petit serveur local, par exemple `npx vite` dans le dossier.
