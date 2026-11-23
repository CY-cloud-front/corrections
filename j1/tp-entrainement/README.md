# TP d'entraînement · correction

Correction testée des cinq exercices du TP (mini lecteur de musique).

```sh
npm install
npm run dev
```

Chaque exercice a sa page, avec des liens de l'une à l'autre :

| Page | Exercice | Fichier |
| --- | --- | --- |
| `ex1.html` | 1 · like-button, en natif | `src/like-button.js` |
| `ex2.html` | 2 · playlist-header, en natif | `src/playlist-header.js` |
| `ex3.html` | 3 · track-item, en Lit | `src/track-item.js` |
| `ex4.html` | 4 · play-list, en Lit | `src/play-list.js` |
| `index.html` | 5 · music-app, en Lit | `src/music-app.js` |

`src/format.js` contient la conversion de la durée (354 → « 5:54 »), partagée par track-item et music-app.

## Points à montrer pendant la correction

- **1 · like-button** : `Number(getAttribute('count'))`, sinon 127 + 1 donne « 1271 ». L'événement `like` a `bubbles` et `composed` pour arriver jusqu'à `document`. La page `ex1.html` contient `button { color: red }` : le bouton n'est pas touché.
- **2 · playlist-header** : le template est cloné une fois, puis `attributeChangedCallback` ne met à jour que l'élément concerné. `textContent` affiche un nom piégé en texte. Sans `cover`, l'image est cachée et le dégradé du conteneur apparaît. Le `like-button` est placé dans le slot.
- **3 · track-item** : `static properties` (pas de décorateurs), valeurs par défaut dans le constructor. `playing` avec `reflect: true`, stylé avec `:host([playing])`. Un clic sur la ligne émet `track-play`, sans que le morceau se mette en évidence lui-même.
- **4 · play-list** : `map` pour les lignes, `?playing=${t.id === this.currentId}`, résumé calculé avec `reduce` dans `render()`. `tracks.push()` ne réaffiche rien : il faut un nouveau tableau.
- **5 · music-app** : l'état remonte dans `music-app` (`tracks`, `currentId`, `elapsed`), passé avec `.tracks` et `.currentId`. Le chronomètre est lancé dans `connectedCallback` et arrêté dans `disconnectedCallback`, avec les appels à `super`.

`currentId` est une propriété de play-list, pas un `state` : à l'exercice 4, play-list la change elle-même ; à l'exercice 5, c'est music-app qui la lui donne. L'événement `track-play` continue de remonter jusqu'à music-app, donc la même play-list marche dans les deux cas.

Dans `index.html`, une barre de liens vers les autres pages s'ajoute à `<music-app>`. Dans le TP, la page ne contient que la balise.
