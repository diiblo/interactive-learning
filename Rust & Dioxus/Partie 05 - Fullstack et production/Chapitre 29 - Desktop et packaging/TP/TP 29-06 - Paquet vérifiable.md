# TP 29-06 — Paquet vérifiable

**Niveau :** Avancé · **Cours :** [[29 - Applications web desktop et packaging]]

> [!warning] Travaille sans ouvrir le corrigé
> Tu peux regarder [[Corrige 29-06 - Paquet vérifiable]] après une première implémentation et des tests.

## Situation
Tu construis et fiabilises StudyFlow, une application de suivi des cours et des tâches.

## Mission
Construire une archive ou un installateur sur l’OS courant et rédiger la checklist de recette.

## Travail demandé
1. Définir les entrées, le résultat et les cas limites.
2. Écrire un premier essai ; distinguer ce qui relève du client, du serveur ou de l'environnement.
3. Exécuter les vérifications pertinentes (`cargo test`, `cargo check`, `dx serve` ou recette sur machine cible).
4. Conserver les messages d'erreur et expliquer les corrections apportées.
5. Comparer ensuite ton approche au corrigé.

## Critères d'acceptation
Type de package pertinent, ouverture testée, checksum écrit.

## Questions avant correction
- Comment reproduire le résultat sur une autre machine ?
- Quelle défaillance pourrait rester invisible dans un cas normal ?
- Quelle preuve objective garderas-tu ?

**Retour :** [[29 - Index des TP]].
