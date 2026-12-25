# Corrigé 01 — Créer un champ texte contrôlé

**Chapitre 08 · Correspond au :** [[02 - Interactivite et etat/08 - Formulaires et saisies/TP/TP 01 - Créer un champ texte contrôlé|TP 01]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [prenom, setPrenom] = useState('');
  return <main><h1>Profil</h1>
    <label htmlFor="prenom">Prénom</label>
    <input id="prenom" value={prenom} onChange={e => setPrenom(e.target.value)} />
    <p>Bonjour {prenom.trim() || 'visiteur'} !</p>
  </main>;
}
```

## Pourquoi cette solution fonctionne

`value` et `onChange` doivent être présents ensemble pour garder un champ contrôlé.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

L’affichage suit chaque frappe ; supprimer les caractères remet le texte de remplacement.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
