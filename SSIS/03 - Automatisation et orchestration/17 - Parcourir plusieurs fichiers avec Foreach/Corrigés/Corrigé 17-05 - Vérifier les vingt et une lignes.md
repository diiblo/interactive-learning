---
title: "Corrigé 17-05 - Vérifier les vingt et une lignes"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-17]
---

# Corrigé 17-05 - Vérifier les vingt et une lignes

**Énoncé :** [[Atelier 17-05 - Vérifier les vingt et une lignes]] · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Démarche et correction

Le SQL cible possède 21 lignes : exactement 7 avec la provenance A, 8 avec B et 6 avec C. Deux fichiers peuvent avoir `Ligne = 1` car la clé SQL est composite `(FichierSource, Ligne)`. Un total différent indique une source figée, une conversion échouée ou un fichier non trouvé.

## Vérification

```sql
SELECT RIGHT(FichierSource,CHARINDEX(N'',REVERSE(FichierSource))-1) AS Fichier,
       COUNT(*) AS Nb
FROM dbo.TauxBatch_16_18 GROUP BY FichierSource ORDER BY Fichier;
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 17-05 - Vérifier les vingt et une lignes|Revenir à l’atelier]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Retour au cours]]
