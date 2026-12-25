---
title: "Corrigé 04-06 - Tester une seconde exécution"
formation: SSIS
tags: [ssis, correction, chapitre-04]
---
# Corrigé 04-06 - Tester une seconde exécution

**Consigne initiale :** [[Atelier 04-06 - Tester une seconde exécution]].

## Démarche et résultat attendu

Après deux charges du fichier à 8 lignes, `COUNT(*)` vaut 16 si aucun traitement n’a supprimé les lignes. Cause : insertion cumulative. Amélioration pédagogique : Execute SQL `TRUNCATE` avant le Data Flow (chapitre 05).

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 04-06 - Tester une seconde exécution|Retour à l'énoncé]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
