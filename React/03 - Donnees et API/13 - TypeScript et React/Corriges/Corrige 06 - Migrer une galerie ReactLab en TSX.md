# Corrigé TP 06 — Migrer une galerie ReactLab en TSX

**Objectif :** Créer un mini-portfolio TSX avec modèle `Projet`, composant `CarteProjet`, état `Projet[]` et une recherche typée. Compiler avec `npx tsc --noEmit`.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
// src/types.ts
export type Projet = { id: number; nom: string; categorie: string };

// src/CarteProjet.tsx
import type { Projet } from './types';
export function CarteProjet({ projet }: { projet: Projet }) {
  return <article><h3>{projet.nom}</h3><p>{projet.categorie}</p></article>;
}

// src/App.tsx
import { useState } from 'react';
import { CarteProjet } from './CarteProjet';
import type { Projet } from './types';
const depart: Projet[] = [{ id: 1, nom: 'ReactLab', categorie: 'Frontend' }];
export default function App() {
  const [recherche, setRecherche] = useState('');
  const visibles = depart.filter(p => p.nom.toLowerCase().includes(recherche.toLowerCase()));
  return <main><label>Recherche <input value={recherche}
    onChange={e => setRecherche(e.currentTarget.value)} /></label>
    {visibles.map(p => <CarteProjet key={p.id} projet={p} />)}</main>;
}
```

## Pourquoi cela fonctionne

La migration ajoute des contrats sans changer le fonctionnement des composants.

## Vérifications

- Compilation TypeScript sans erreur ; filtre opérationnel.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas remplacer une vérification réelle par un cast `as Projet` ou un `any`.

[[03 - Donnees et API/13 - TypeScript et React/TP/TP 06 - Migrer une galerie ReactLab en TSX|Revenir à l’énoncé]] · [[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Retour au chapitre]]
