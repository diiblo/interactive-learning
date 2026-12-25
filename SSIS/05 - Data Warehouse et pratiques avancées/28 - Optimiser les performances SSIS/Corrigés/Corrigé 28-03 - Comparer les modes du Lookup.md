---
title: "Corrigé 28-03 - Comparer les modes du Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-28]
---

# Corrigé 28-03 — Comparer les modes du Lookup

**Exercice :** [[Atelier 28-03 - Comparer les modes du Lookup]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Pour 6 devises, un cache complet est souvent raisonnable mais ne prouve rien pour des millions de clés.
2. Veille à ne pas écrire accidentellement `DeviseKey` dans une table qui ne la possède pas : tu peux le supprimer juste avant la destination du banc d’essai.
3. Une différence de compteur ou de requête invalide la comparaison.

## Résultat cible

Les modes rendent 21 000 lignes et 0 non-match ; un mode n’est déclaré plus rapide que si des mesures le justifient.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 28-03 - Comparer les modes du Lookup]] · [[Chapitre 28 - Optimiser les performances SSIS]].
