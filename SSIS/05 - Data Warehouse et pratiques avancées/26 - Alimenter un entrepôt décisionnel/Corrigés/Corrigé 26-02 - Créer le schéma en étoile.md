---
title: "Corrigé 26-02 - Créer le schéma en étoile"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-26]
---

# Corrigé 26-02 — Créer le schéma en étoile

**Atelier associé :** [[Atelier 26-02 - Créer le schéma en étoile]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. Les dimensions possèdent des clés techniques `IDENTITY` sauf `DateKey` (AAAAMMJJ).
2. `DW26_FactTaux` référence les trois clés dimensions.
3. Le schéma se trouve dans `SSIS_Lab`, pas dans AdventureWorksDW2025.

## Critères de vérification

**Attendu :** 4 tables : 3 dimensions + 1 fait ; aucune ligne de fait n’est créée par le DDL.

**Point de vigilance :** Les objets de laboratoire portent le préfixe `DW26_`.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 26-02 - Créer le schéma en étoile|Retour à l'atelier]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]]
