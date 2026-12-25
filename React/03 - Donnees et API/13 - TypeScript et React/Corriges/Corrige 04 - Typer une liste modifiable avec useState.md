# Corrigé TP 04 — Typer une liste modifiable avec useState

**Objectif :** Initialiser `useState<Projet[]>([])`, ajouter un projet, puis le marquer `termine` sans muter les objets. Conserver les identifiants.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
import { useState } from 'react';
type Projet = { id: number; nom: string; termine: boolean };
export function Edition() {
  const [projets, setProjets] = useState<Projet[]>([]);
  function ajouter() {
    setProjets(anciens => [...anciens, { id: Date.now(), nom: 'Nouveau', termine: false }]);
  }
  function terminer(id: number) {
    setProjets(anciens => anciens.map(p => p.id === id ? { ...p, termine: true } : p));
  }
  return <><button onClick={ajouter}>Ajouter</button>
    {projets.map(p => <button key={p.id} onClick={() => terminer(p.id)}>
      {p.nom} — {p.termine ? 'Terminé' : 'En cours'}
    </button>)}</>;
}
```

## Pourquoi cela fonctionne

Les copies avec `...` respectent l’immuabilité attendue par React.

## Vérifications

- Deux ajouts donnent deux objets ; terminer le premier n’altère pas le second.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas remplacer une vérification réelle par un cast `as Projet` ou un `any`.

[[03 - Donnees et API/13 - TypeScript et React/TP/TP 04 - Typer une liste modifiable avec useState|Revenir à l’énoncé]] · [[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Retour au chapitre]]
