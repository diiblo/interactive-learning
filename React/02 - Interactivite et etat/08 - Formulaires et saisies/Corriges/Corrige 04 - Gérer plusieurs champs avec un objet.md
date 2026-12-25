# Corrigé 04 — Gérer plusieurs champs avec un objet

**Chapitre 08 · Correspond au :** [[02 - Interactivite et etat/08 - Formulaires et saisies/TP/TP 04 - Gérer plusieurs champs avec un objet|TP 04]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [form, setForm] = useState({ titre: '', categorie: 'web', niveau: 'debutant' });
  function changer(champ, valeur) { setForm(f => ({ ...f, [champ]: valeur })); }
  return <main><h1>Nouveau projet</h1>
    <label>Titre <input value={form.titre} onChange={e => changer('titre', e.target.value)} /></label>
    <label>Catégorie <select value={form.categorie} onChange={e => changer('categorie', e.target.value)}><option value="web">Web</option><option value="outils">Outils</option></select></label>
    <label>Niveau <select value={form.niveau} onChange={e => changer('niveau', e.target.value)}><option value="debutant">Débutant</option><option value="avance">Avancé</option></select></label>
    <p>Aperçu : {form.titre || 'Sans titre'} · {form.categorie} · {form.niveau}</p>
  </main>;
}
```

## Pourquoi cette solution fonctionne

`{ ...f, [champ]: valeur }` reconstruit l’objet, conserve les autres propriétés et évite la mutation.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Changer un champ ne modifie pas les deux autres ; l’aperçu reflète la saisie.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
