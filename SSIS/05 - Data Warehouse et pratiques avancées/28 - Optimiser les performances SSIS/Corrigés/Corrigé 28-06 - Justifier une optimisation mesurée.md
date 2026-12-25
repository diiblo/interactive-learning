---
title: "Corrigé 28-06 - Justifier une optimisation mesurée"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-28]
---

# Corrigé 28-06 — Justifier une optimisation mesurée

**Exercice :** [[Atelier 28-06 - Justifier une optimisation mesurée]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Sans durée observée, on doit écrire "non mesuré" et ne pas calculer de faux débit.
2. Comparer des médianes réduit l’influence d’un essai atypique sans garantir la robustesse statistique.
3. Une optimisation n’est acceptée qu’après preuve de conservation des lignes et compatibilité avec la reprise.

## Résultat cible

Une décision argumentée et reproductible ; 21 000 lignes de benchmark / 21 faits métier, aucune contamination.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 28-06 - Justifier une optimisation mesurée]] · [[Chapitre 28 - Optimiser les performances SSIS]].
