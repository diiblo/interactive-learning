---
title: "Corrigé 04-04 - Vérifier le mapping"
formation: SSIS
tags: [ssis, correction, chapitre-04]
---
# Corrigé 04-04 - Vérifier le mapping

**Consigne initiale :** [[Atelier 04-04 - Vérifier le mapping]].

## Démarche et résultat attendu

`CurrencyDate` doit alimenter `CurrencyDate` et `EndOfDayRate` doit alimenter `EndOfDayRate`. Une inversion peut aboutir à des valeurs fausses tout en réussissant car les colonnes de staging sont textuelles ; le contrôle `TRY_CONVERT` ou une inspection des colonnes met en évidence le problème.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 04-04 - Vérifier le mapping|Retour à l'énoncé]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
