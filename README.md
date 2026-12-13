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
