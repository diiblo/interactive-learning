---
title: "Corrigé 17-06 - Prouver une relance idempotente"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-17]
---

# Corrigé 17-06 - Prouver une relance idempotente

**Énoncé :** [[Atelier 17-06 - Prouver une relance idempotente]] · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Démarche et correction

Le `DELETE WHERE FichierSource = ?` supprime **uniquement** les lignes du fichier courant avant de les réinsérer. Les trois fichiers restent chargés ; le total n'augmente pas à 42. La journalisation conserve une trace par passage. Cette stratégie est didactique : un échec après suppression laisserait potentiellement un fichier partiellement chargé ; cela appelle une meilleure stratégie de production.

## Vérification

```sql
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18;
SELECT Etape,Etat,COUNT(*) AS Traces FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH17' GROUP BY Etape,Etat;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 17-06 - Prouver une relance idempotente|Revenir à l’atelier]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Retour au cours]]
