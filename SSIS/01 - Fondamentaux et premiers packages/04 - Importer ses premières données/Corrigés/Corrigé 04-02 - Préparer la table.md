---
title: "Corrigé 04-02 - Préparer la table"
formation: SSIS
tags: [ssis, correction, chapitre-04]
---
# Corrigé 04-02 - Préparer la table

**Consigne initiale :** [[Atelier 04-02 - Préparer la table]].

## Démarche et résultat attendu

`SELECT COUNT(*) FROM SSIS_Lab.dbo.TauxChangeBruts;` retourne 0 avant import si table vierge ; `Id` est une identité, `DateInsertion` a un défaut. Le script prépare `SSIS_Lab`, non `AdventureWorksDW2025`.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 04-02 - Préparer la table|Retour à l'énoncé]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
