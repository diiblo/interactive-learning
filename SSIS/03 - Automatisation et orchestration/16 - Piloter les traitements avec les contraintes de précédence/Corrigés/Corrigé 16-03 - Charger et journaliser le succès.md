---
title: "Corrigé 16-03 - Charger et journaliser le succès"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-16]
---

# Corrigé 16-03 - Charger et journaliser le succès

**Énoncé :** [[Atelier 16-03 - Charger et journaliser le succès]] · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Démarche et correction

Le fichier A a exactement les identifiants 1, 2, 3, 4, 5, 8, 9 : 7 lignes. Le nom du fichier est conservé en provenance. L'audit SQL doit retrouver 7 lignes et au moins un journal `CH16/SUCCES/7`. La purge ciblée permet de rejouer ce fichier sans dupliquer.

## Vérification

```sql
SELECT COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv';
SELECT TOP (5) Etat,NbLignes FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 16-03 - Charger et journaliser le succès|Revenir à l’atelier]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au cours]]
