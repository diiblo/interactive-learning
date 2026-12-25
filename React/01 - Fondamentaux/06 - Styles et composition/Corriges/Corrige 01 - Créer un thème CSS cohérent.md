# Corrigé 01 — Créer un thème CSS cohérent

**Chapitre 06 · Correspond au [[01 - Fondamentaux/06 - Styles et composition/TP/TP 01 - Créer un thème CSS cohérent|TP 01]]**

## Solution de référence

```jsx
/* src/index.css */
:root {
  --surface: #ffffff;
  --texte: #172033;
  --accent: #2456a6;
  --rayon: 1rem;
}
body { margin: 0; color: var(--texte); background: #f3f6fb; }

/* src/App.css */
.card {
  background: var(--surface);
  border: 1px solid #cad5e5;
  border-left: 4px solid var(--accent);
  border-radius: var(--rayon);
  padding: 1.25rem;
}

/* src/App.jsx */
import './App.css';
export default function App() {
  return <main><article className="card">Projet React</article>
    <article className="card">Projet JavaScript</article></main>;
}
```

## Pourquoi cela fonctionne

Les variables CSS jouent le rôle de tokens de conception : une modification du thème se répercute sur plusieurs composants. `index.css` est importé une fois depuis `main.jsx`.

## Comment vérifier

- [ ] Les variables se trouvent dans `:root`.
- [ ] Les deux cartes héritent d’un style commun.
- [ ] Modifier `--accent` change les éléments ciblés sans reprendre tous les sélecteurs.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
