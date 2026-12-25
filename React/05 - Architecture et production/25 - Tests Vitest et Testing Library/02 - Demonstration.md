# Démonstration — De la règle métier au clic utilisateur

**Résultat attendu :** trois niveaux de test d'un petit gestionnaire de tâches, chacun avec une responsabilité claire.

## Étape 1 — Exécuter les tests du domaine

```sh
cd "Ressources/Code/ReactLab-Lot09"
npm install
npm test
```

Dans `src/domain/tasks.test.ts`, repère le cas `getTaskStats` puis modifie temporairement la valeur attendue. Exécute le test, lis le diff et rétablis la valeur. Le but est d’apprendre à **comprendre** l’échec.

## Étape 2 — Lire le DOM comme une personne

Dans `src/components/TaskForm.test.tsx` :

```tsx
const user = userEvent.setup();
render(<TaskForm onAdd={onAdd} />);
await user.type(screen.getByRole('textbox', {name:'Nouvelle tâche'}),'Nouvelle recette');
await user.click(screen.getByRole('button', {name:'Ajouter'}));
expect(onAdd).toHaveBeenCalledWith('Nouvelle recette');
```

Observe que le test ne connaît pas le nom du state interne de `TaskForm`.

## Étape 3 — Faire fonctionner les composants ensemble

Dans `src/components/TaskBoard.test.tsx`, le formulaire ajoute une tâche et la recherche filtre la liste. Laisse les vrais composants fonctionner ; inspecte le DOM avec `within(screen.getByRole('list'))`.

## Étape 4 — Reconnaître les limites

Retire le label du champ : le test accessible doit échouer. En revanche, ce test ne te dira pas si le contraste CSS est suffisant : tu auras besoin du navigateur et d'un audit dédié.

**Contrôle :** `npm test` doit revenir au vert après correction. Fais ensuite les TP 01–06 sans consulter le dossier `Corriges`.
