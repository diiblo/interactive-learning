# Chapitre 25 — Tests de composants avec Vitest et React Testing Library

## Objectifs

- distinguer **test unitaire**, **test de composant**, **test d'intégration** et **E2E** ;
- installer Vitest + `jsdom` + React Testing Library dans un projet Vite TypeScript ;
- écrire des tests qui reflètent le comportement de l'utilisateur ;
- simuler la saisie et les clics avec `userEvent` ;
- tester une erreur accessible, un callback et une liste filtrée ;
- comprendre l'isolation, les faux positifs et les limites de `jsdom`.

## 1. Pourquoi tester ?

Un test est un **contrat exécutable**. Il décrit une attente vérifiable : une tâche vide doit être refusée, une tâche créée doit apparaître, une case cochée doit devenir terminée. Le test doit rester valable même si tu réorganises les fonctions internes du composant.

| Niveau | Cible | Exemple dans Quality Lab |
|---|---|---|
| Unitaire | fonction pure | `getTaskStats([{done:true}, ...])` donne le bon total |
| Composant | React + DOM simulé | le bouton « Ajouter » appelle `onAdd` |
| Intégration | plusieurs composants | formulaire + liste + recherche travaillent ensemble |
| E2E | navigateur réel | créer une tâche, actualiser, constater la persistance |

**Ne confonds pas couverture et confiance** : 100 % de lignes exécutées ne garantit pas la bonne gestion d'une erreur réseau ou d'un clavier.

## 2. Installer le laboratoire

L'exemple est fourni dans `Ressources/Code/ReactLab-Lot09`. Depuis ce dossier :

```bash
npm install
npm test
npm run test:watch
```

Pour équiper un autre projet Vite :

```bash
npm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
```

Dans `vite.config.ts` :

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
```

Le fichier `src/test/setup.ts` importe `@testing-library/jest-dom/vitest`. `jsdom` simule les API DOM dans Node : ce n'est **pas un navigateur complet** (pas de vrai rendu CSS, pas de saisie native assistive, etc.).

## 3. Anatomie d'un test

```ts
import { it, expect } from 'vitest';
import { getTaskStats } from './tasks';

it('calcule les tâches terminées', () => {
  const result = getTaskStats([
    { id:'a', title:'Publier', done:true },
    { id:'b', title:'Relire', done:false },
  ]);
  expect(result).toEqual({ total:2, done:1 });
});
```

Les étapes : **Arrange** (préparer), **Act** (agir), **Assert** (vérifier). Une assertion doit exprimer un résultat observé, pas un appel interne à `useState`.

## 4. Rendre un composant et trouver les éléments

```tsx
import { render, screen } from '@testing-library/react';
import TaskForm from './TaskForm';

render(<TaskForm onAdd={() => {}} />);
expect(screen.getByRole('textbox', { name:'Nouvelle tâche' }))
  .toBeInTheDocument();
```

Privilégie `getByRole` avec le **nom accessible**, puis `getByLabelText` pour les formulaires. Ce choix pousse à utiliser des vrais `<button>`, `<label>`, `<input>` et une sémantique correcte. `getByRole` **lève une erreur** si l'élément manque. `queryByRole` peut retourner `null`. `findByRole` attend un élément asynchrone et renvoie une promesse.

## 5. Reproduire une action humaine

```tsx
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
const user = userEvent.setup();
const onAdd = vi.fn();
render(<TaskForm onAdd={onAdd} />);
await user.type(screen.getByRole('textbox', {name:'Nouvelle tâche'}), 'Réviser');
await user.click(screen.getByRole('button', {name:'Ajouter'}));
expect(onAdd).toHaveBeenCalledWith('Réviser');
```

`userEvent` est généralement plus proche des interactions réelles qu'un `fireEvent` isolé. Toujours `await` ses actions asynchrones. Tu testes le composant **depuis l'extérieur**.

## 6. Les situations qui méritent un test

- **Entrée vide** : aucune création, message `role="alert"`.
- **Espaces** : le titre est nettoyé (`trim`).
- **Liste vide** : un message remplace la liste.
- **Recherche sans résultat** : le DOM signale « Aucune tâche trouvée ».
- **Changement d'état** : la case terminée se coche ; le compteur se recalcule.
- **Isolation** : chaque test prépare ses propres données, restaure les mocks ou le `localStorage`.

Pour l'asynchrone, préfère `await screen.findByRole(...)` ou `waitFor` à `setTimeout` fixe. Les assertions doivent porter sur des états pertinents, pas sur des délais arbitraires.

## 7. Tester sans se mentir

Ne teste pas « `useState` a été appelé » : c'est un détail d'implémentation. Ne remplace pas l'API entière par un mock si ton objectif est de vérifier l'API réellement sécurisée (ces contrôles appartiennent aux tests de serveur et aux E2E).

Les tests `jsdom` valident la structure DOM et les interactions simulées, **pas** le focus réel entre navigateurs, le rendu visuel exact, les performances ou les autorisations backend.

## Ressources

- https://vitest.dev/guide/environment
- https://testing-library.com/docs/react-testing-library/intro/
- https://testing-library.com/docs/queries/about/
- https://testing-library.com/docs/queries/byrole/

## À retenir

Un bon test est **lisible, déterministe, isolé et formulé en langage utilisateur**. Le chapitre suivant vérifiera ces mêmes contrats dans un navigateur réel.
