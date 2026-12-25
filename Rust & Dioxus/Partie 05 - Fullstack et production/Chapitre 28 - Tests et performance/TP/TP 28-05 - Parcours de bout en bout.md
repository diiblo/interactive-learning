# TP 28-05 — Parcours de bout en bout

**Niveau :** Avancé · **Cours :** [[28 - Tests, debogage et performance]]

> [!warning] Travaille sans ouvrir le corrigé
> Tu peux regarder [[Corrige 28-05 - Parcours de bout en bout]] après une première implémentation et des tests.

## Situation
Tu construis et fiabilises StudyFlow, une application de suivi des cours et des tâches.

## Mission
Définir et automatiser un parcours web StudyFlow : créer une tâche, vérifier sa présence, rafraîchir.

## Travail demandé
1. Définir les entrées, le résultat et les cas limites.
2. Écrire un premier essai ; distinguer ce qui relève du client, du serveur ou de l'environnement.
3. Exécuter les vérifications pertinentes (`cargo test`, `cargo check`, `dx serve` ou recette sur machine cible).
4. Conserver les messages d'erreur et expliquer les corrections apportées.
5. Comparer ensuite ton approche au corrigé.

## Critères d'acceptation
Sélecteurs stables ; aucun test ne dépend de délais fixes ; état nettoyé après test.

## Questions avant correction
- Comment reproduire le résultat sur une autre machine ?
- Quelle défaillance pourrait rester invisible dans un cas normal ?
- Quelle preuve objective garderas-tu ?

**Retour :** [[28 - Index des TP]].
