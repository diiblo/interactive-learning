---
title: "Corrigé 30-02 - Dessiner les packages de la solution"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-30]
---

# Corrigé 30-02 — Dessiner les packages de la solution

**Exercice :** [[Atelier 30-02 - Dessiner les packages de la solution]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. L’orchestrateur doit démarrer le Data Warehouse seulement après la publication de données sources contrôlées.
2. Un seul GUID métier par tentative suffit à corréler les logs métier ; SSISDB attribue indépendamment son execution_id.
3. Les enfants peuvent être exécutés par Execute Package Task ou par orchestration comparable documentée.

## Résultat cible

Schéma présentant clairement les 3 étapes ordonnées et les contrats d’échec.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 30-02 - Dessiner les packages de la solution]] · [[Chapitre 30 - Concevoir une solution ETL complète]].
