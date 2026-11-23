# TP J1 · message-input — correction

Le même composant en deux versions, sur la même page :

- `src/message-input-natif.js` : Web Component natif, sans bibliothèque
- `src/message-input-lit.js` : la même chose en Lit
- `src/main.js` : le parent, qui écoute `message-send` et ajoute le message à une liste

Les deux balises ont un nom différent (`message-input-natif` et `message-input-lit`) : un nom de balise ne peut être enregistré qu'une seule fois.

```sh
npm install
npm run dev
```

## Ce que le composant fait travailler

| Notion | Dans le composant |
| --- | --- |
| Props | `placeholder`, `max-length` (attributs) |
| État | `text`, le texte saisi |
| État dérivé | le compteur `maxLength - text.length`, jamais stocké |
| Événement | `message-send`, avec `{ text }` dans `detail` |
| Accessibilité | un vrai `<button>`, un `aria-label` sur le champ |

## Points à montrer pendant la correction

- **Natif** : le Shadow DOM est créé une seule fois dans le `constructor`. `refresh()` ne met à jour que le compteur et l'état du bouton. Refaire `innerHTML` à chaque frappe recréerait le champ et lui ferait perdre le focus.
- **Natif** : `getAttribute('max-length')` renvoie une chaîne, d'où le `Number(…)`.
- **Lit** : `static properties` au lieu des décorateurs, et les valeurs par défaut dans le `constructor` (un champ de classe casserait la réactivité).
- **Lit** : `.value=${this.text}` permet de vider le champ en faisant simplement `this.text = ''`.
- **Les deux** : `bubbles` et `composed` sont nécessaires ici, car le parent écoute sur `document`.
