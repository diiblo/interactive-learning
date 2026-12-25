---
title: "Corrigé 29-03 - Paramétrer un secret dans SSISDB"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-29]
---

# Corrigé 29-03 — Paramétrer un secret dans SSISDB

**Exercice :** [[Atelier 29-03 - Paramétrer un secret dans SSISDB]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Le catalogue masque les valeurs sensibles à l’inspection mais une application peut les divulguer si elle les écrit volontairement.
2. Le mapping d’environnement doit être testé lors du lancement.
3. Ne colle pas la valeur du secret de test dans ton corrigé.

## Résultat cible

Deux configurations exécutables sans redéploiement et aucune valeur sensible révélée dans les preuves.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 29-03 - Paramétrer un secret dans SSISDB]] · [[Chapitre 29 - Personnaliser et sécuriser les traitements]].
