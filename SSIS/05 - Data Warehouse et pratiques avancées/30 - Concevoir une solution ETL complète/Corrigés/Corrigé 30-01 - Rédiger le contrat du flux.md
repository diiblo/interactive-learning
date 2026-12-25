---
title: "Corrigé 30-01 - Rédiger le contrat du flux"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-30]
---

# Corrigé 30-01 — Rédiger le contrat du flux

**Exercice :** [[Atelier 30-01 - Rédiger le contrat du flux]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Les noms de fichiers sont une partie de l’identité source.
2. Le taux est non additif : présenter des moyennes contextualisées, pas sommer des taux.
3. La borne ValidFrom est incluse et ValidTo est exclue.

## Résultat cible

Un contrat complet : 21 lignes attendues, 6 devises, 8 dates, 3 canaux, 7 versions SCD.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 30-01 - Rédiger le contrat du flux]] · [[Chapitre 30 - Concevoir une solution ETL complète]].
