# Corrigé 02 — Utiliser select, textarea et checkbox

**Chapitre 08 · Correspond au :** [[02 - Interactivite et etat/08 - Formulaires et saisies/TP/TP 02 - Utiliser select, textarea et checkbox|TP 02]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [categorie, setCategorie] = useState('web');
  const [description, setDescription] = useState('');
  const [publie, setPublie] = useState(false);
  return <main><h1>Paramètres</h1>
    <label>Catégorie <select value={categorie} onChange={e => setCategorie(e.target.value)}><option value="web">Web</option><option value="outils">Outils</option></select></label>
    <label>Description <textarea value={description} onChange={e => setDescription(e.target.value)} /></label>
    <label><input type="checkbox" checked={publie} onChange={e => setPublie(e.target.checked)} /> Publié</label>
    <p>Catégorie : {categorie} · {publie ? 'visible' : 'brouillon'}</p><p>{description || 'Description vide'}</p>
  </main>;
}
```

## Pourquoi cette solution fonctionne

Pour une checkbox, lire `e.target.checked`, pas la chaîne `e.target.value`.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Chaque contrôle met à jour son aperçu ; la case utilise bien `checked`.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
