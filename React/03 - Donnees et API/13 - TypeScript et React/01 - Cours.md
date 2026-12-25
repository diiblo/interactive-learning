# Chapitre 13 — TypeScript dans React

## Objectif

À la fin du chapitre, tu sais faire évoluer un projet `.jsx` vers `.tsx` : tu définis des contrats clairs pour les **props**, les **événements**, l’**état** et les données reçues d'une API. Tu distingues la vérification de TypeScript au développement de la validation nécessaire **à l'exécution**.

## 1. TypeScript : du JavaScript avec des types

TypeScript analyse ton code avant l'exécution, puis le transforme en JavaScript. Les types ne sont plus présents dans le navigateur. Ce n'est ni une base de données ni une validation automatique du JSON reçu d'un serveur.

```ts
const nom: string = 'ReactLab';
const nombre: number = 5;
const publie: boolean = true;
// nombre = 'cinq'; // erreur TypeScript
```

Lance `npm create vite@latest reactlab-v5 -- --template react-ts`, puis `npm install`, `npm run dev`. Pour reprendre ReactLab, tu peux migrer progressivement : renommer des composants `.jsx` en `.tsx`, ajouter des types et corriger les erreurs renvoyées par `npx tsc --noEmit`.

## 2. Les contrats des composants

Les props décrivent ce que le parent doit fournir. En cas de propriété facultative, le composant prévoit une valeur par défaut.

```tsx
type CarteProjetProps = {
  nom: string;
  categorie?: string;
  termine: boolean;
};

function CarteProjet({ nom, categorie = 'Divers', termine }: CarteProjetProps) {
  return (
    <article>
      <h2>{nom}</h2>
      <p>{categorie}</p>
      <span>{termine ? 'Terminé' : 'En cours'}</span>
    </article>
  );
}

// <CarteProjet nom="Portfolio" termine={false} />
```

**Pourquoi c'est utile :** tu évites d'inverser `string` et `boolean` et tu sais quelles informations sont attendues sans lire le code interne.

## 3. Modéliser les données du métier

Utilise `type` ou `interface` pour exprimer les objets. Les valeurs attendues en quantité finie sont souvent mieux exprimées par une union littérale.

```ts
export type Statut = 'idee' | 'en-cours' | 'termine';

export type Projet = {
  id: number;
  nom: string;
  statut: Statut;
  categorie: string;
};

const projets: Projet[] = [
  { id: 1, nom: 'Portfolio', statut: 'termine', categorie: 'Frontend' },
];

const termines = projets.filter((projet) => projet.statut === 'termine');
```

Préférer `Projet[]` à `any[]` : `any` empêche TypeScript de te signaler tes erreurs. Si la forme d'une valeur est réellement inconnue, commence par `unknown` puis vérifie-la.

## 4. États et événements

TypeScript infère parfois le type, mais une liste vide a besoin d'aide. Pour les événements, réutilise les types React.

```tsx
import { useState, type ChangeEvent } from 'react';
import type { Projet } from './types';

function Recherche() {
  const [texte, setTexte] = useState('');
  const [projets, setProjets] = useState<Projet[]>([]);

  function changer(event: ChangeEvent<HTMLInputElement>) {
    setTexte(event.currentTarget.value);
  }

  return (
    <>
      <input value={texte} onChange={changer} aria-label="Rechercher" />
      <p>{projets.length} projet(s)</p>
    </>
  );
}
```

**Règle :** ne force jamais le type simplement pour faire disparaître une erreur. Un `as Projet[]` après `response.json()` ne prouve pas que le serveur renvoie bien ce format.

## 5. Décrire plusieurs états possibles

Une union discriminée rend les transitions lisibles et empêche des combinaisons impossibles :

```ts
type Chargement<T> =
  | { statut: 'en-attente' }
  | { statut: 'reussi'; donnees: T }
  | { statut: 'erreur'; message: string };

function resumer(resultat: Chargement<Projet[]>): string {
  if (resultat.statut === 'erreur') return resultat.message;
  if (resultat.statut === 'en-attente') return 'Chargement…';
  return `${resultat.donnees.length} projets`; // ici, donnees existe
}
```

## 6. Vérifier les données extérieures

TypeScript ne s'exécute pas dans le navigateur. Quand le serveur renvoie un JSON, vérifie **au minimum** sa forme avant de le montrer à l'utilisateur.

```ts
function estProjet(valeur: unknown): valeur is Projet {
  if (typeof valeur !== 'object' || valeur === null) return false;
  const objet = valeur as Record<string, unknown>;
  return typeof objet.id === 'number'
    && typeof objet.nom === 'string'
    && typeof objet.categorie === 'string'
    && (objet.statut === 'idee' || objet.statut === 'en-cours' || objet.statut === 'termine');
}
```

Ce garde de type traite un contrat précis et simplifié. Pour des réponses complexes, tu découvriras au chapitre 16 une bibliothèque de validation de schémas.

## 7. Migration par étapes de ReactLab

1. Crée un projet `react-ts` et copie tes composants progressivement.
2. Commence par `src/types.ts` pour les objets métier.
3. Ajoute les props des composants puis les états et événements.
4. Fais remonter les erreurs de types avec `npx tsc --noEmit`.
5. Conserve un contrôle explicite des données reçues de l'API.

**Erreurs fréquentes :** `any` partout, un état `useState([])` mal typé, oublier `?` sur une prop facultative, considérer `as` comme une validation et confondre un type d'objet avec sa valeur réelle.

## À retenir

- `.tsx` pour les composants contenant du JSX ; `.ts` pour les types et fonctions sans JSX.
- Les types documentent le contrat et détectent des erreurs **avant exécution**.
- L'API est une frontière non fiable ; `unknown` puis contrôle runtime.
- Le type doit correspondre au modèle métier, pas au hasard des données disponibles.

## Passage à la pratique

[[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Parcours et 6 TP du chapitre 13]]
