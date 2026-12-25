---
title: "Corrigé 06-04 - Diagnostiquer un fichier absent"
formation: SSIS
tags: [ssis, correction, chapitre-06]
---
# Corrigé 06-04 - Diagnostiquer un fichier absent

**Consigne initiale :** [[Atelier 06-04 - Diagnostiquer un fichier absent]].

## Démarche et résultat attendu

Cause : fichier non trouvé ou non accessible ; correction : rétablir le chemin valide et contrôler les droits. Relancer puis vérifier `COUNT(*) = 8`. L’erreur peut se produire pendant la validation ou l’exécution.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 06-04 - Diagnostiquer un fichier absent|Retour à l'énoncé]] · [[Chapitre 06 - Exécuter et déboguer un package|Retour au cours]]
