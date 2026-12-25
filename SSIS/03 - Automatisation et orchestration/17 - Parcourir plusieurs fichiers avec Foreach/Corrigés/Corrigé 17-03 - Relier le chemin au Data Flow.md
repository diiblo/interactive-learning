---
title: "Corrigé 17-03 - Relier le chemin au Data Flow"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-17]
---

# Corrigé 17-03 - Relier le chemin au Data Flow

**Énoncé :** [[Atelier 17-03 - Relier le chemin au Data Flow]] · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Démarche et correction

Le même Data Flow est réutilisé trois fois. La propriété du Connection Manager **doit suivre** la variable ; il ne suffit pas de mapper la variable dans Foreach. Sans expression, tu importerais trois fois A. La colonne SQL `FichierSource` contient le chemin de chaque fichier.

## Vérification

```sql
SELECT FichierSource,COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
GROUP BY FichierSource ORDER BY FichierSource;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 17-03 - Relier le chemin au Data Flow|Revenir à l’atelier]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Retour au cours]]
