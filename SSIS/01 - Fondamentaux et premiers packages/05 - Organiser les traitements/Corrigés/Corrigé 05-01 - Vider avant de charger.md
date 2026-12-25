---
title: "Corrigé 05-01 - Vider avant de charger"
formation: SSIS
tags: [ssis, correction, chapitre-05]
---
# Corrigé 05-01 - Vider avant de charger

**Consigne initiale :** [[Atelier 05-01 - Vider avant de charger]].

## Démarche et résultat attendu

La contrainte `Success` relie `SQL_ViderStaging` au Data Flow. Chaque exécution réussie charge exactement 8 lignes, sans cumuler ; vérifier `COUNT(*)` = 8 à la fin des deux exécutions.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 05-01 - Vider avant de charger|Retour à l'énoncé]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
