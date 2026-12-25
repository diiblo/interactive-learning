# Corrigé 03 — Valider une adresse e-mail

**Chapitre 08 · Correspond au :** [[02 - Interactivite et etat/08 - Formulaires et saisies/TP/TP 03 - Valider une adresse e-mail|TP 03]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [email, setEmail] = useState('');
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');
  function soumettre(e) {
    e.preventDefault(); const valeur = email.trim();
    if (!valeur.includes('@') || valeur.startsWith('@') || valeur.endsWith('@')) {
      setErreur('Saisis une adresse e-mail valide.'); setSucces(''); return;
    }
    setErreur(''); setSucces(`Adresse enregistrée : ${valeur}`);
  }
  return <main><h1>Contact</h1><form onSubmit={soumettre} noValidate>
    <label htmlFor="email">E-mail</label><input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={Boolean(erreur)} aria-describedby={erreur ? 'err-email' : undefined} />
    {erreur && <p id="err-email" role="alert">{erreur}</p>}
    <button type="submit">Valider</button></form><p role="status">{succes}</p>
  </main>;
}
```

## Pourquoi cette solution fonctionne

`noValidate` est volontaire ici pour démontrer la validation personnalisée ; en pratique, la validation HTML reste également utile.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Une valeur vide ou sans `@` est refusée et une adresse valide affiche la confirmation.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
