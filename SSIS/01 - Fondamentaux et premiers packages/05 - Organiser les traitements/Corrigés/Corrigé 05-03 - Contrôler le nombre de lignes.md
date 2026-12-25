---
title: "Corrigé 05-03 - Contrôler le nombre de lignes"
formation: SSIS
tags: [ssis, correction, chapitre-05]
---
# Corrigé 05-03 - Contrôler le nombre de lignes

**Consigne initiale :** [[Atelier 05-03 - Contrôler le nombre de lignes]].

## Démarche et résultat attendu

Quand le volume attendu est 8 et 8 lignes sont chargées : succès. Avec une exigence fictive de 9 : la requête lève l’erreur 50001. Remets le seuil à 8 à la fin.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 05-03 - Contrôler le nombre de lignes|Retour à l'énoncé]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
