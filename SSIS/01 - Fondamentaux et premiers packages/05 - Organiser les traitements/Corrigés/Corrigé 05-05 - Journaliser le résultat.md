---
title: "Corrigé 05-05 - Journaliser le résultat"
formation: SSIS
tags: [ssis, correction, chapitre-05]
---
# Corrigé 05-05 - Journaliser le résultat

**Consigne initiale :** [[Atelier 05-05 - Journaliser le résultat]].

## Démarche et résultat attendu

Le premier test insère une ligne `OK` ; le test fautif doit insérer une ligne `ECHEC` si la branche rouge est effectivement lancée. Vérifie avec `SELECT Etape, Statut, Detail FROM SSIS_Lab.dbo.JournalExecution ORDER BY Id DESC;`. Ce journal manuel n’est pas un log d’infrastructure SSIS.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 05-05 - Journaliser le résultat|Retour à l'énoncé]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
