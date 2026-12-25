---
title: "Corrigé 07-01 - Reconnaître les types"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-07]
---

# Corrigé 07-01 - Reconnaître les types

**Énoncé :** [[Atelier 07-01 - Reconnaître les types]].

## Démarche corrigée

En entrée, six `DT_STR` (longueurs 10/20/30/30/30/30). En sortie convertie : `Ligne` → `LigneI4` (`DT_I4`) vers SQL `INT` ; `DateTaux` → `DateSQL` (`DT_DBDATE`) vers `DATE` ; `TauxMoyen` et `TauxCloture` → `MoyenNum` et `ClotureNum` (`DT_NUMERIC`, précision 12, échelle 4) vers `DECIMAL(12,4)`. `CodeDevise` et `Canal` restent texte pour CH07. `DT_STR` dépend d’une page de codes ; `DT_WSTR` est Unicode. Un nombre décimal exact évite les écarts d’arrondi approximatifs de `FLOAT`.

## Vérification et piège

Les types de pipeline ne sont pas automatiquement ceux de SQL Server. Vérifie l’onglet Advanced de Flat File et l’onglet Mappings de OLE DB Destination.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 07-01 - Reconnaître les types|Revoir l'atelier]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
