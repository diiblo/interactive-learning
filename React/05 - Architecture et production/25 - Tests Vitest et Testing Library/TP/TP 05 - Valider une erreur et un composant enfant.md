# TP 05 — Valider une erreur et un composant enfant

**Chapitre :** 25 · **Difficulté :** Avancé · **Durée indicative :** 40 à 60 minutes

## Situation

Le produit doit refuser une tâche vide et le clic sur une case doit notifier le parent de la bonne ligne.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/25 - Tests Vitest et Testing Library/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/25 - Tests Vitest et Testing Library/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Teste le clic « Ajouter » avec saisie vide : pas d’appel à `onAdd`.
2. Vérifie qu’un texte d’erreur est annoncé via `role="alert"`.
3. Rends `TaskItem` avec `id="x"`, et clique sur sa case à cocher.
4. Vérifie `onToggle("x")` et non un autre identifiant.

## Critères de réussite

- [ ] Aucune création sur entrée vide.
- [ ] L’erreur est détectable par son rôle.
- [ ] Le callback reçoit l’identifiant attendu.

## Indice (à lire après une première tentative)

Sépare les deux cas dans deux tests : un pour le formulaire, un pour `TaskItem`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/25 - Tests Vitest et Testing Library/Corriges/Corrige 05 - Valider une erreur et un composant enfant|Ouvrir le corrigé du TP 05]]
