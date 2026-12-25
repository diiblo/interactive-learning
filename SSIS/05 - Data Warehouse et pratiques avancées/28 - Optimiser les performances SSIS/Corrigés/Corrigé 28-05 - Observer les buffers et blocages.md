---
title: "Corrigé 28-05 - Observer les buffers et blocages"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-28]
---

# Corrigé 28-05 — Observer les buffers et blocages

**Exercice :** [[Atelier 28-05 - Observer les buffers et blocages]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Un Sort peut être bloquant et maintenir des buffers jusqu’à produire la sortie ; ce comportement peut limiter le débit.
2. On ne prétend pas qu’un tri crée nécessairement un spool ; cela dépend de la mémoire et de la charge.
3. Le tri n’a pas de raison métier dans ce flux si la destination n’exige aucun ordre.

## Résultat cible

Compte identique avec et sans tri, différences observées ou absence d’écart clairement documentée.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 28-05 - Observer les buffers et blocages]] · [[Chapitre 28 - Optimiser les performances SSIS]].
