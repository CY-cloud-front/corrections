# Starter · Bobine, catalogue de films en CSS

Le projet du J4 : un catalogue de films en React, déjà écrit, mais sans style. Au fil de la journée, on complète les fichiers CSS.

## Lancer le projet

```sh
npm install
npm run dev
```

## Ce qui est fourni

- Trois pages : les 22 films du studio Ghibli (`#/`), une fiche (`#/film/2`) et ma sélection (`#/selection`).
- Les données dans `src/data/films.json`, et les affiches dans `public/posters/`, en deux largeurs : 240 px et 480 px.
- Le bouton « Mode sombre » pose `data-theme="dark"` sur `<html>`.
- Les cartes, les badges et les fiches ont un attribut `data-genre` avec le genre du film : `fantasy`, `comedy`, `drama`…
- `src/styles/reset.css`, prêt à l’emploi.

Les données viennent de la [Studio Ghibli API](https://ghibliapi.vercel.app/) (synopsis en anglais), les affiches de The Movie Database. L’API ne donne pas de genres : ils ont été ajoutés à la main.

## Ce qu’il faut compléter

Les fichiers CSS : chacun commence par la liste des classes utilisées dans son composant.

- `src/styles/theme.css` et `src/styles/base.css` : styles globaux, importés par `src/styles/index.css`.
- Un fichier `.css` à côté de chaque composant et de chaque page.
- La carte est un CSS Module : `FilmCard.module.css`.

Les composants sont déjà écrits : on ne touche au JSX que pour les images responsives.
