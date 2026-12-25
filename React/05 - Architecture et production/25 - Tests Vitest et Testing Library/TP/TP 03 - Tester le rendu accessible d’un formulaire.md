# TP 03 — Tester le rendu accessible d’un formulaire

**Chapitre :** 25 · **Difficulté :** Intermédiaire · **Durée indicative :** 30 à 46 minutes

## Situation

Un formulaire doit être trouvable par son étiquette, et non par une classe CSS susceptible de changer.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/25 - Tests Vitest et Testing Library/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/25 - Tests Vitest et Testing Library/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Ouvre `TaskForm.tsx`.
2. Rends `<TaskForm onAdd={() => {}} />` dans un test React Testing Library.
3. Recherche la zone de saisie par `getByRole("textbox", {name:"Nouvelle tâche"})`.
4. Vérifie que le bouton « Ajouter » est présent.

## Critères de réussite

- [ ] Le test ne dépend d’aucun nom de classe.
- [ ] Les deux contrôles sont identifiés par un rôle et un nom.
- [ ] Le test échoue si le label accessible est supprimé.

## Indice (à lire après une première tentative)

Utilise `render`, `screen` et `toBeInTheDocument` après avoir importé jest-dom dans `setup.ts`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/25 - Tests Vitest et Testing Library/Corriges/Corrige 03 - Tester le rendu accessible d’un formulaire|Ouvrir le corrigé du TP 03]]
