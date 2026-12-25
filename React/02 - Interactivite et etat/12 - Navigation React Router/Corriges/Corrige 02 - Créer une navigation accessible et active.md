# Corrigé TP 02 — Créer une navigation accessible et active

**Chapitre 12** · [[02 - Interactivite et etat/12 - Navigation React Router/TP/TP 02 - Créer une navigation accessible et active|Retour à l’énoncé]]

## Une solution possible

```jsx
import { NavLink } from 'react-router';
export default function Menu() {
  return <nav aria-label="Navigation principale">
    <NavLink end to="/" className={({ isActive }) => isActive ? 'active' : ''}>Accueil</NavLink>
    <NavLink to="/taches" className={({ isActive }) => isActive ? 'active' : ''}>Tâches</NavLink>
  </nav>;
}
// Ajouter dans CSS : .active { font-weight: 800; text-decoration: underline; }
```

## Pourquoi cela fonctionne

`NavLink` fournit l’état actif. Pour des liens externes, conserver un `<a href>` classique.

## Vérification concrète

Le lien `/taches` reçoit une classe active uniquement lorsqu’on est sur la page correspondante.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
