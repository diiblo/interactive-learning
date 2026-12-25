---
title: "Corrigé 28-01 - Mesurer une référence"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-28]
---

# Corrigé 28-01 — Mesurer une référence

**Exercice :** [[Atelier 28-01 - Mesurer une référence]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. L’index `(LotSynth,FichierSource,Ligne)` garantit une seule occurrence par copie synthétique.
2. Le script `03_28_controles_lecture.sql` doit retourner 21 000 lignes et aucun `LotSynth` avec un effectif différent de 21.
3. Une capture de réussite SSIS et trois durées réelles prouvent le test ; le SQL seul ne prouve pas quelle transformation SSIS a tourné.

## Résultat cible

Chaque essai charge exactement 21 000 lignes et ne modifie pas les 21 faits DW27. Trois durées réellement observées, pas inventées.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 28-01 - Mesurer une référence]] · [[Chapitre 28 - Optimiser les performances SSIS]].
