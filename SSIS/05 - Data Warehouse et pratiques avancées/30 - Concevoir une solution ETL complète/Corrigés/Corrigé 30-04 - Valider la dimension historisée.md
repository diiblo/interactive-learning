---
title: "Corrigé 30-04 - Valider la dimension historisée"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-30]
---

# Corrigé 30-04 — Valider la dimension historisée

**Exercice :** [[Atelier 30-04 - Valider la dimension historisée]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Une dimension historisée peut contenir plusieurs lignes pour EUR mais une seule `IsCurrent=1`.
2. La procédure Type 2 du chapitre 27 ignore une valeur identique, ce qui garantit la relance du cas nominal.
3. Le scénario d’historisation EUR est fictif, pas une information sur les devises réelles.

## Résultat cible

7 versions de dimensions dont 2 EUR ; 4 faits EUR ancienne version et 2 nouvelle ; reste stable à la relance.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 30-04 - Valider la dimension historisée]] · [[Chapitre 30 - Concevoir une solution ETL complète]].
