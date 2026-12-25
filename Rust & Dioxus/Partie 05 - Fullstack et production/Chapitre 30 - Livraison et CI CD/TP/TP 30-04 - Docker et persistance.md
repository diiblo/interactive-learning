# TP 30-04 — Docker et persistance

**Niveau :** Intermédiaire · **Cours :** [[30 - Architecture, Docker, CI CD et deploiement]]

> [!warning] Travaille sans ouvrir le corrigé
> Tu peux regarder [[Corrige 30-04 - Docker et persistance]] après une première implémentation et des tests.

## Situation
Tu construis et fiabilises StudyFlow, une application de suivi des cours et des tâches.

## Mission
Préparer un plan de conteneurisation et expliciter où vivent la base et les secrets.

## Travail demandé
1. Définir les entrées, le résultat et les cas limites.
2. Écrire un premier essai ; distinguer ce qui relève du client, du serveur ou de l'environnement.
3. Exécuter les vérifications pertinentes (`cargo test`, `cargo check`, `dx serve` ou recette sur machine cible).
4. Conserver les messages d'erreur et expliquer les corrections apportées.
5. Comparer ensuite ton approche au corrigé.

## Critères d'acceptation
Base conservée après remplacement du conteneur ; aucun secret embarqué.

## Questions avant correction
- Comment reproduire le résultat sur une autre machine ?
- Quelle défaillance pourrait rester invisible dans un cas normal ?
- Quelle preuve objective garderas-tu ?

**Retour :** [[30 - Index des TP]].
