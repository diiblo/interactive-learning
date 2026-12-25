---
title: "Corrigé 17-04 - Remettre le compteur à zéro"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-17]
---

# Corrigé 17-04 - Remettre le compteur à zéro

**Énoncé :** [[Atelier 17-04 - Remettre le compteur à zéro]] · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Démarche et correction

Les valeurs par fichier doivent être 7, 8, 6, **dans un ordre qui peut varier**. Un reset effectué seulement au début du package produit des compteurs cumulés et un bilan faux. La valeur de la variable **à la fin du package** reflète le dernier fichier, pas le total 21.

## Vérification

```sql
SELECT RIGHT(FichierSource,LEN(N'taux_lot_A.csv')) AS Suffixe, NbLignes
FROM dbo.JournalBatch_16_18 WHERE Etape=N'CH17' AND Etat=N'SUCCES'
ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 17-04 - Remettre le compteur à zéro|Revenir à l’atelier]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Retour au cours]]
