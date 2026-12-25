---
title: "Corrigé 07-02 - Créer les tables typées"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-07]
---

# Corrigé 07-02 - Créer les tables typées

**Énoncé :** [[Atelier 07-02 - Créer les tables typées]].

## Démarche corrigée

Dans SSMS : `USE SSIS_Lab; EXEC sp_help N'dbo.TauxConvertis'; EXEC sp_help N'dbo.RejetsTechniques';` (en deux instructions séparées si nécessaire). La première table possède `Ligne INT` clé primaire, `DateTaux DATE`, les deux taux `DECIMAL(12,4)` ; la seconde garde toutes les chaînes source et `ErrorCode`/`ErrorColumn` INT. Les tables du lot 04–06 ne sont pas supprimées.

## Vérification et piège

Ne pas exécuter une purge globale pour préparer cet atelier ; observer la base active `DB_NAME()` avant toute action.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 07-02 - Créer les tables typées|Revoir l'atelier]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
