# TP 03-05 — Deviner un code fixe

**Niveau :** Avancé · **Chapitre :** [[03 - Conditions match et boucles]]

## Situation et travail demandé
Écrire un programme qui demande un nombre jusqu’à obtenir le code 42. Utiliser `loop`, `match` sur `parse::<i32>()` et `break` ; une saisie non numérique doit provoquer un nouveau tour, pas un crash.

## Critères de validation
42 termine la boucle ; 20 et `abc` ne la terminent pas.

## Démarche de résolution
1. Prédire le résultat et identifier les données.
2. Écrire une première version minimale dans `src/main.rs`.
3. Exécuter `cargo check`, puis `cargo run`.
4. Tester au moins deux variations de données (s'il y a des entrées).
5. Expliquer à voix haute pourquoi le programme fonctionne.

- [ ] Mon code compile.
- [ ] Le comportement respecte les critères.
- [ ] J'ai essayé une variante.
- [ ] Je peux expliquer ma solution.

> [!warning] Corrigé à consulter après l'essai
> [[Corrige 03-05 - Deviner un code fixe]]

Retour : [[03 - Index des TP]].
