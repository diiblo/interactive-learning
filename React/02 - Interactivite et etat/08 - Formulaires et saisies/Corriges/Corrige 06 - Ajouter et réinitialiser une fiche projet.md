# Corrigé 06 — Ajouter et réinitialiser une fiche projet

**Chapitre 08 · Correspond au :** [[02 - Interactivite et etat/08 - Formulaires et saisies/TP/TP 06 - Ajouter et réinitialiser une fiche projet|TP 06]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [projets, setProjets] = useState([]); const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('web'); const [erreur, setErreur] = useState('');
  function ajouter(e) {
    e.preventDefault(); const texte = titre.trim();
    if (texte.length < 3) { setErreur('Au moins trois caractères utiles.'); return; }
    setProjets(l => [...l, { id: crypto.randomUUID(), titre: texte, categorie }]);
    setTitre(''); setCategorie('web'); setErreur('');
  }
  return <main><h1>Mes projets ({projets.length})</h1>
    <form onSubmit={ajouter} noValidate><label>Titre <input value={titre} onChange={e => setTitre(e.target.value)} /></label>
      <label>Catégorie <select value={categorie} onChange={e => setCategorie(e.target.value)}><option value="web">Web</option><option value="outils">Outils</option></select></label>
      <button type="submit">Ajouter</button>{erreur && <p role="alert">{erreur}</p>}</form>
    <ul>{projets.map(p => <li key={p.id}>{p.titre} · {p.categorie}</li>)}</ul>
  </main>;
}
```

## Pourquoi cette solution fonctionne

`crypto.randomUUID()` convient ici dans un navigateur moderne ; une application serveur utiliserait aussi une identité fournie par le backend.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Deux soumissions valides ajoutent deux lignes ; un titre composé d’espaces est rejeté.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
