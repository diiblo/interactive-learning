---
title: "Corrigé 30-03 - Orchestrer les dimensions et faits"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-30]
---

# Corrigé 30-03 — Orchestrer les dimensions et faits

**Exercice :** [[Atelier 30-03 - Orchestrer les dimensions et faits]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Ne pas utiliser un Lookup EUR qui renverrait plusieurs versions sans condition de date.
2. En SQL, l’exemple `13_27_solution_faits_historises.sql` prouve la bonne jointure temporelle ; SSIS doit vérifier exactement une correspondance par fait.
3. En cas d’élément manquant, la bonne sortie est une erreur contrôlée, jamais une clé 0 improvisée.

## Résultat cible

21 faits historisés, aucun orphelin, 0 duplicat sur `(FichierSource,Ligne)` et dimensions complètes.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 30-03 - Orchestrer les dimensions et faits]] · [[Chapitre 30 - Concevoir une solution ETL complète]].
