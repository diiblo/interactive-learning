---
title: "Corrigé 16-06 - Auditer les contraintes"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-16]
---

# Corrigé 16-06 - Auditer les contraintes

**Énoncé :** [[Atelier 16-06 - Auditer les contraintes]] · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Démarche et correction

La clé `(FichierSource,Ligne)` et la purge ciblée préservent l'idempotence du fichier A. Deux journaux pour A peuvent exister après deux lancements : le journal est un **historique**, contrairement à la cible. Un `Row Count=7` ne suffit pas à garantir 7 inserts si la destination échoue.

## Vérification

```sql
SELECT COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv';
SELECT COUNT(*) AS ExecutionsSucces FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' AND Etat=N'SUCCES'
  AND RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv';
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 16-06 - Auditer les contraintes|Revenir à l’atelier]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au cours]]
