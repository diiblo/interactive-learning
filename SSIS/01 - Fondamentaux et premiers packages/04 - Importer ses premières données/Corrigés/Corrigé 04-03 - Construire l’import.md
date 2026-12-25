---
title: "Corrigé 04-03 - Construire l’import"
formation: SSIS
tags: [ssis, correction, chapitre-04]
---
# Corrigé 04-03 - Construire l’import

**Consigne initiale :** [[Atelier 04-03 - Construire l’import]].

## Démarche et résultat attendu

Utilise un gestionnaire Flat File délimité par virgule et le code page adapté, quatre colonnes `DT_STR`. Laisse `Id` et `DateInsertion` non mappés. Vérifie `SELECT COUNT(*)` = 8 et `CHF=2`, `EUR=3`, `USD=3`. Si la table contenait déjà des données, la vider **dans la base de labo** avant le test.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 04-03 - Construire l’import|Retour à l'énoncé]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
