# Kanban · Lit

Le TP Kanban en Lit, écrit en TypeScript sans décorateurs : les propriétés sont déclarées dans `static properties`.

```sh
npm install
npm run dev
```

Chaque composant est un Web Component, avec son propre shadow DOM : son CSS ne sort pas du composant. Les variables CSS (`--border`, `--muted`…) sont définies dans `src/index.css` et traversent le shadow DOM.
