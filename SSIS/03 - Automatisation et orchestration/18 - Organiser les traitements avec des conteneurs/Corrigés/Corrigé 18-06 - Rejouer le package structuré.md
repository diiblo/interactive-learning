---
title: "Corrigé 18-06 - Rejouer le package structuré"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-18]
---

# Corrigé 18-06 - Rejouer le package structuré

**Énoncé :** [[Atelier 18-06 - Rejouer le package structuré]] · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Démarche et correction

Les deux lancements doivent aboutir au même **état métier** de 21 lignes et trois groupes de 7/8/6. Le nombre de lignes du **journal** augmente, ce qui est souhaité pour tracer les exécutions. Le test final n'a de valeur que si les packages ont été construits et exécutés ; le SQL fourni n'exécute pas SSIS à ta place.

## Vérification

```sql
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18;
SELECT FichierSource,COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
GROUP BY FichierSource ORDER BY FichierSource;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 18-06 - Rejouer le package structuré|Revenir à l’atelier]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Retour au cours]]
