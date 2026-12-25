---
title: "Corrigé 05-04 - Observer la branche rouge"
formation: SSIS
tags: [ssis, correction, chapitre-05]
---
# Corrigé 05-04 - Observer la branche rouge

**Consigne initiale :** [[Atelier 05-04 - Observer la branche rouge]].

## Démarche et résultat attendu

La tâche de journal peut s’exécuter après l’échec du contrôle et insérer une ligne `ECHEC`. Attention : cela ne répare pas le contrôle et ne garantit pas le statut global `Success` du package. La flèche rouge est du Control Flow.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 05-04 - Observer la branche rouge|Retour à l'énoncé]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
