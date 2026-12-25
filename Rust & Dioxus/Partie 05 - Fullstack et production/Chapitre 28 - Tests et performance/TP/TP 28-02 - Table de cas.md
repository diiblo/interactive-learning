# TP 28-02 — Table de cas

**Niveau :** Débutant · **Cours :** [[28 - Tests, debogage et performance]]

> [!warning] Travaille sans ouvrir le corrigé
> Tu peux regarder [[Corrige 28-02 - Table de cas]] après une première implémentation et des tests.

## Situation
Tu construis et fiabilises StudyFlow, une application de suivi des cours et des tâches.

## Mission
Créer au moins six tests pour une validation de note entre 0 et 20, sans paniquer sur entrée absente.

## Travail demandé
1. Définir les entrées, le résultat et les cas limites.
2. Écrire un premier essai ; distinguer ce qui relève du client, du serveur ou de l'environnement.
3. Exécuter les vérifications pertinentes (`cargo test`, `cargo check`, `dx serve` ou recette sur machine cible).
4. Conserver les messages d'erreur et expliquer les corrections apportées.
5. Comparer ensuite ton approche au corrigé.

## Critères d'acceptation
Bornes 0 et 20 acceptées ; 21 et absence refusées.

## Questions avant correction
- Comment reproduire le résultat sur une autre machine ?
- Quelle défaillance pourrait rester invisible dans un cas normal ?
- Quelle preuve objective garderas-tu ?

**Retour :** [[28 - Index des TP]].
