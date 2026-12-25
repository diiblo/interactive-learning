# Démonstration — Migrer une carte ReactLab vers TypeScript

**Préparation :** `npm create vite@latest reactlab-v5 -- --template react-ts`, puis `cd reactlab-v5 && npm install`.

1. Ajoute `src/types.ts` :

```ts
export type Statut = 'idee' | 'en-cours' | 'termine';
export type Projet = { id: number; nom: string; statut: Statut };
```

2. Ajoute `src/CarteProjet.tsx` :

```tsx
import type { Projet } from './types';
export function CarteProjet({ projet }: { projet: Projet }) {
  return <article><strong>{projet.nom}</strong><p>{projet.statut}</p></article>;
}
```

3. Utilise `<CarteProjet projet={{ id: 1, nom: 'ReactLab', statut: 'idee' }} />` dans `App.tsx`.
4. Remplace `statut: 'idee'` par `statut: 'brouillon'` : observe l'erreur TypeScript ; rétablis la valeur correcte.
5. Exécute `npx tsc --noEmit`, puis `npm run dev`.

**Question :** que se passerait-il si les données venaient d'un serveur renvoyant `statut: 'brouillon'` ? Réponse : TypeScript ne les validerait pas à l'exécution ; il faut vérifier le JSON.
