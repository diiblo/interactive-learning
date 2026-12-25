---
title: "Corrigé 28-02 - Réduire les colonnes transférées"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-28]
---

# Corrigé 28-02 — Réduire les colonnes transférées

**Exercice :** [[Atelier 28-02 - Réduire les colonnes transférées]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Le gain potentiel vient de buffers moins larges, mais la taille du laboratoire peut rendre l’écart négligeable.
2. Tu dois noter un changement mesurable, ou conclure "gain non démontré" ; ne supprime jamais le champ `FichierSource` ou `Ligne`.
3. Les suppressions de colonnes ne remplacent pas l’optimisation de la requête source ou du plan SQL.

## Résultat cible

21 000 lignes dans les deux variantes, mêmes rejets, et un tableau de médianes comparables.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 28-02 - Réduire les colonnes transférées]] · [[Chapitre 28 - Optimiser les performances SSIS]].
