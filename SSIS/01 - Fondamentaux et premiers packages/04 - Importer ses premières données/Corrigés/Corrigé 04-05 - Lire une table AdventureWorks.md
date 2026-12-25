---
title: "Corrigé 04-05 - Lire une table AdventureWorks"
formation: SSIS
tags: [ssis, correction, chapitre-04]
---
# Corrigé 04-05 - Lire une table AdventureWorks

**Consigne initiale :** [[Atelier 04-05 - Lire une table AdventureWorks]].

## Démarche et résultat attendu

Requête source suggérée : `SELECT CurrencyKey, CurrencyAlternateKey, CurrencyName FROM dbo.DimCurrency;` avec connexion vers AdventureWorksDW2025. Destination : `SSIS_Lab.dbo.DimCurrencyCopie`. **Ne pas** imposer un volume inventé ; comparer `COUNT(*)` dans les deux tables et vider seulement la copie de labo si tu rejoues.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 04-05 - Lire une table AdventureWorks|Retour à l'énoncé]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
