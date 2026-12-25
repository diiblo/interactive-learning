---
title: "Corrigé 29-04 - Auditer les droits effectifs"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-29]
---

# Corrigé 29-04 — Auditer les droits effectifs

**Exercice :** [[Atelier 29-04 - Auditer les droits effectifs]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Un résultat NULL de `HAS_PERMS_BY_NAME` peut signifier que l’objet n’existe pas ou n’est pas visible.
2. Être membre de db_owner ou sysadmin n’est pas une exigence fonctionnelle d’un ETL.
3. Les droits SQL, SSISDB et NTFS sont trois domaines distincts.

## Résultat cible

Matrice de permissions minimales et capture des droits observés du compte de test.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 29-04 - Auditer les droits effectifs]] · [[Chapitre 29 - Personnaliser et sécuriser les traitements]].
