# Chapitre 08 — Formulaires et saisies contrôlées

**Objectif :** récupérer et valider des données utilisateur dans React, sans bibliothèque supplémentaire.

## 1. Qui contrôle l'input ?

Un champ HTML peut conserver sa propre valeur (non contrôlé), mais on peut aussi confier cette valeur à React. Un champ **contrôlé** combine `value` et `onChange` :

```jsx
import { useState } from 'react';

function Champ() {
  const [nom, setNom] = useState('');
  return <label>
    Nom <input value={nom} onChange={e => setNom(e.target.value)} />
  </label>;
}
```

Ne jamais écrire `value={nom}` sans `onChange` si le champ doit être modifiable. Si l'input commence contrôlé, son `value` doit rester une chaîne : utiliser `''` plutôt que `undefined`.

## 2. Saisir plusieurs types de valeurs

```jsx
const [publie, setPublie] = useState(false);
const [categorie, setCategorie] = useState('web');

<input type="checkbox" checked={publie}
  onChange={e => setPublie(e.target.checked)} />
<select value={categorie} onChange={e => setCategorie(e.target.value)}>
  <option value="web">Web</option>
  <option value="outils">Outils</option>
</select>
```

Une case à cocher utilise `checked` et `e.target.checked`, **pas** `value` et `e.target.value`. Un `<textarea>` contrôlé utilise `value`, et non un contenu enfant. Les `<select>` et les boutons radio se gèrent aussi par `onChange`.

## 3. Soumettre sans recharger la page

```jsx
function FormProjet() {
  const [titre, setTitre] = useState('');
  const [message, setMessage] = useState('');
  function handleSubmit(e) {
    e.preventDefault();
    if (titre.trim().length < 3) {
      setMessage('Au moins trois caractères.');
      return;
    }
    setMessage(`Projet « ${titre.trim()} » enregistré dans la session.`);
    setTitre('');
  }
  return <form onSubmit={handleSubmit}>
    <label htmlFor="titre">Titre</label>
    <input id="titre" required minLength={3}
      value={titre} onChange={e => setTitre(e.target.value)} />
    <button type="submit">Enregistrer</button>
    <p role="status">{message}</p>
  </form>;
}
```

Le bouton `type="submit"` déclenche `onSubmit`, y compris avec la touche **Entrée**. `preventDefault()` évite le rechargement natif de la page. La validation HTML (`required`, `minLength`) se combine à la validation métier en JavaScript ; on ne doit pas considérer les contrôles du navigateur comme une mesure de sécurité serveur.

## 4. Données d'un formulaire sous forme d'objet

```jsx
const [formulaire, setFormulaire] = useState({ titre: '', categorie: 'web' });
function modifier(champ, valeur) {
  setFormulaire(f => ({ ...f, [champ]: valeur }));
}
```

La copie `{ ...f }` conserve les autres champs. Pour un formulaire court, des états séparés sont souvent plus simples ; pour un ensemble de champs lié à une même entité, un objet peut être plus lisible. Dans les deux cas, **ne pas muter** l'objet d'état.

## 5. Validation et accessibilité

- Mettre un `<label htmlFor>` relié à un `id` unique par champ.
- Afficher une erreur précise et lui donner un `id`, référencé par `aria-describedby`.
- Mettre `aria-invalid={Boolean(erreur)}` si le champ est invalide.
- Utiliser `type="email"`, `required` et `maxLength` quand ils apportent une vraie aide.
- Valider aussi au moment de la soumission et afficher un message de succès approprié (`role="status"`).
- Faire attention à l'espace : `.trim()` nettoie le début et la fin, mais ne remplace pas les autres validations.

Un `input type="number"` renvoie une **chaîne** via `event.target.value` ; convertir explicitement avec `Number(...)` et vérifier `Number.isFinite` si nécessaire.

## 6. Réinitialiser et éviter les états contradictoires

Réinitialiser les champs contrôlés en mettant à jour leurs setters ; un `form.reset()` seul ne réinitialise pas forcément l'état React. On calcule les erreurs à partir de données existantes quand c'est possible, plutôt que stocker dans trois états indépendants une même information.

## 7. Limites du chapitre

Nous n'introduisons pas React Hook Form ni Zod ici : ils sont prévus au chapitre 16. Nous ne sauvegardons pas encore les projets sur un serveur ; à ce stade, le formulaire ajoute un élément à un tableau en mémoire.

**Sources :** [React — input](https://react.dev/reference/react-dom/components/input), [React — select](https://react.dev/reference/react-dom/components/select), [React — textarea](https://react.dev/reference/react-dom/components/textarea).
