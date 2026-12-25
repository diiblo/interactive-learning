---
title: "Corrigé 12-01 - Préparer les compteurs"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-12]
---

# Corrigé 12-01 - Préparer les compteurs

**Exercice :** [[Atelier 12-01 - Préparer les compteurs]] · **Cours :** [[Chapitre 12 - Trier, agréger et compter]].

## Démarche et réponse attendue

Les deux variables existent avant la configuration des composants et sont visibles depuis le Data Flow. Leur portée Package leur permet d’être consultées dans une tâche suivante. Le TRUNCATE est limité à `dbo.SyntheseStatut`.

## Vérification reproductible

Les deux valeurs **initiales** sont zéro ; pas encore les valeurs finales.

## Erreur à éviter

Une variable de portée trop réduite peut être invisible dans Row Count.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 12-01 - Préparer les compteurs|Retour à l'atelier]] · [[Chapitre 12 - Trier, agréger et compter|Retour au chapitre]]
