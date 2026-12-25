# Corrigé TP 05 — Gérer une page 404 et la navigation après une action

**Chapitre 12** · [[02 - Interactivite et etat/12 - Navigation React Router/TP/TP 05 - Gérer une page 404 et la navigation après une action|Retour à l’énoncé]]

## Une solution possible

```jsx
import { Link, useNavigate } from 'react-router';
export function Introuvable() { return <main><h1>Page introuvable</h1><p>Cette adresse n’existe pas.</p><Link to="/">Retour à l’accueil</Link></main>; }
export function Formulaire() {
  const navigate = useNavigate();
  function ajouter(e) { e.preventDefault(); /* valider et enregistrer la tâche ici */ navigate('/taches'); }
  return <form onSubmit={ajouter}><label>Titre <input required minLength={3} /></label><button>Ajouter</button></form>;
}
// Dans le routeur : <Route path="*" element={<Introuvable />} />
```

## Pourquoi cela fonctionne

Cette démonstration montre la navigation ; l’enregistrement est volontairement laissé à connecter au provider du TP précédent.

## Vérification concrète

`/xyz` affiche le 404 ; après une création valide, le navigateur affiche `/taches`.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
