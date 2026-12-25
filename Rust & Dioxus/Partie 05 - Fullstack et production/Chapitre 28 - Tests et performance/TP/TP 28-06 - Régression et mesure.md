# TP 28-06 — Régression et mesure

**Niveau :** Avancé · **Cours :** [[28 - Tests, debogage et performance]]

> [!warning] Travaille sans ouvrir le corrigé
> Tu peux regarder [[Corrige 28-06 - Régression et mesure]] après une première implémentation et des tests.

## Situation
Tu construis et fiabilises StudyFlow, une application de suivi des cours et des tâches.

## Mission
Identifier une fonction lente ou incorrecte, écrire un test de non-régression et noter une mesure avant/après.

## Travail demandé
1. Définir les entrées, le résultat et les cas limites.
2. Écrire un premier essai ; distinguer ce qui relève du client, du serveur ou de l'environnement.
3. Exécuter les vérifications pertinentes (`cargo test`, `cargo check`, `dx serve` ou recette sur machine cible).
4. Conserver les messages d'erreur et expliquer les corrections apportées.
5. Comparer ensuite ton approche au corrigé.

## Critères d'acceptation
La mesure précise les conditions, la modification et le résultat ; test vert.

## Questions avant correction
- Comment reproduire le résultat sur une autre machine ?
- Quelle défaillance pourrait rester invisible dans un cas normal ?
- Quelle preuve objective garderas-tu ?

**Retour :** [[28 - Index des TP]].
