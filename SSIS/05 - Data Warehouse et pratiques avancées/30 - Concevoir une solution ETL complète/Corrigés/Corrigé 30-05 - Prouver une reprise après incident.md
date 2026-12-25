---
title: "Corrigé 30-05 - Prouver une reprise après incident"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-30]
---

# Corrigé 30-05 — Prouver une reprise après incident

**Exercice :** [[Atelier 30-05 - Prouver une reprise après incident]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Le Projet 04 définit la publication transactionnelle par fichier, elle doit rester active.
2. Un checkpoint de SSIS ne remplace pas une transaction SQL et ne garantit pas une relance sûre sans contrôles.
3. Une archive réussie et un commit SQL ne forment pas une transaction distribuée.

## Résultat cible

Après relance nominale : 21 faits, 7 versions ; après incidents isolés : pas de faux succès ni de perte de la dernière version valide.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 30-05 - Prouver une reprise après incident]] · [[Chapitre 30 - Concevoir une solution ETL complète]].
