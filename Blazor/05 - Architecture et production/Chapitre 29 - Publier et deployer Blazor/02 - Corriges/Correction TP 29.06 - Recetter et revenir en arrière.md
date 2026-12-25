---
type: correction
parcours: blazor
lot: 10
chapitre: 29
numero: "29.06"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 29.06 — Recetter et revenir en arrière

## Démarche et solution de référence

Checklist : sauvegarder données et configuration ; mémoriser image/tag ou package N−1 ; déployer N ; tester connexions et contrôles d’accès ; si régression, restaurer N−1 **compatible avec la base**, puis recetter. Pour une vraie migration non réversible, prévoir restauration de sauvegarde/test de compatibilité. Ne pas simuler une panne en supprimant une base utilisée par d'autres.

## Critère de validation

La matrice distingue statut OK/KO/non testé ; le retour arrière est documenté sans prétendre qu’un schéma SQL destructif se restaure seul.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/01 - Ateliers/TP 29.06 - Recetter et revenir en arrière|Retour au TP]] · [[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
