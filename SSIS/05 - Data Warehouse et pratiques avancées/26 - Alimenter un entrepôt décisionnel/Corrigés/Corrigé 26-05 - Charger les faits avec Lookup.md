---
title: "Corrigé 26-05 - Charger les faits avec Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-26]
---

# Corrigé 26-05 — Charger les faits avec Lookup

**Atelier associé :** [[Atelier 26-05 - Charger les faits avec Lookup]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. L’égalité se fait par **valeur métier** ; la destination stocke les **clés de substitution**.
2. Ne charge le fait qu’après les trois dimensions.
3. La solution SQL `07_26_solution_chargement.sql` est un corrigé de référence, pas une preuve de package SSIS.

## Critères de vérification

**Attendu :** 21 faits, aucun fait orphelin et 0 doublon sur `(FichierSource,Ligne)`.

**Point de vigilance :** Ne lancer un remplacement complet de la table de faits que dans le laboratoire et en transaction.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 26-05 - Charger les faits avec Lookup|Retour à l'atelier]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]]
