---
title: "Corrigé 28-04 - Tester le chargement Fast Load"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-28]
---

# Corrigé 28-04 — Tester le chargement Fast Load

**Exercice :** [[Atelier 28-04 - Tester le chargement Fast Load]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Fast Load effectue des insertions groupées ; son bénéfice peut dépendre des index, contraintes, journaux et ressources.
2. Un commit plus gros peut augmenter la quantité à réexécuter après erreur ; la transaction globale doit être conçue séparément.
3. Le critère de succès est la comparaison avec intégrité identique, pas un chiffre de performance universel.

## Résultat cible

Tableau de mesures et justification d’un réglage retenu ou du maintien de la valeur par défaut.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 28-04 - Tester le chargement Fast Load]] · [[Chapitre 28 - Optimiser les performances SSIS]].
