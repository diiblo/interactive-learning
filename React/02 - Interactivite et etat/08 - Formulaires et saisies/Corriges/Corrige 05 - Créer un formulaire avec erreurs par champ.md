# Corrigé 05 — Créer un formulaire avec erreurs par champ

**Chapitre 08 · Correspond au :** [[02 - Interactivite et etat/08 - Formulaires et saisies/TP/TP 05 - Créer un formulaire avec erreurs par champ|TP 05]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [titre, setTitre] = useState(''); const [description, setDescription] = useState('');
  const [erreurs, setErreurs] = useState({}); const [message, setMessage] = useState('');
  function soumettre(e) {
    e.preventDefault();
    const e2 = {};
    if (titre.trim().length < 3) e2.titre = 'Au moins trois caractères.';
    if (description.trim().length < 10) e2.description = 'Au moins dix caractères.';
    setErreurs(e2);
    setMessage(Object.keys(e2).length === 0 ? 'Projet valide !' : 'Corrige les champs signalés.');
  }
  return <main><h1>Créer un projet</h1><form onSubmit={soumettre} noValidate>
    <label htmlFor="titre">Titre</label><input id="titre" value={titre} onChange={e => setTitre(e.target.value)} aria-invalid={Boolean(erreurs.titre)} aria-describedby={erreurs.titre ? 'erreur-titre' : undefined} />
    {erreurs.titre && <p id="erreur-titre" role="alert">{erreurs.titre}</p>}
    <label htmlFor="desc">Description</label><textarea id="desc" value={description} onChange={e => setDescription(e.target.value)} aria-invalid={Boolean(erreurs.description)} aria-describedby={erreurs.description ? 'erreur-desc' : undefined} />
    {erreurs.description && <p id="erreur-desc" role="alert">{erreurs.description}</p>}
    <button type="submit">Créer</button></form><p role="status">{message}</p>
  </main>;
}
```

## Pourquoi cette solution fonctionne

L’objet `erreurs` est reconstruit à chaque soumission ; une erreur ancienne ne doit pas survivre si le champ est devenu valide.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Deux erreurs distinctes apparaissent si tout est vide ; un formulaire valide affiche un succès.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
