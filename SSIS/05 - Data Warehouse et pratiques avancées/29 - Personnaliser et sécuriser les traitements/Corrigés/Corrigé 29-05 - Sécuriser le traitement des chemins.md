---
title: "Corrigé 29-05 - Sécuriser le traitement des chemins"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-29]
---

# Corrigé 29-05 — Sécuriser le traitement des chemins

**Exercice :** [[Atelier 29-05 - Sécuriser le traitement des chemins]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Path.GetFullPath et le séparateur final de la racine évitent certains contournements lexicaux.
2. L’expression régulière ancre un nom attendu : `taux_lot_*.csv` au sens de la politique métier.
3. Pour des chemins non fiables et liens symboliques Windows, compléter par des permissions NTFS et une zone contrôlée.

## Résultat cible

Un fichier autorisé accepté, toutes les entrées invalides refusées avec message sans divulgation.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 29-05 - Sécuriser le traitement des chemins]] · [[Chapitre 29 - Personnaliser et sécuriser les traitements]].
