---
title: "Corrigé 16-05 - Observer un échec réel"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-16]
---

# Corrigé 16-05 - Observer un échec réel

**Énoncé :** [[Atelier 16-05 - Observer un échec réel]] · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Démarche et correction

`X` ne peut pas être converti vers `DT_I4` : sans redirection qui absorberait l'erreur, le Data Flow échoue. Le lien `Failure` exécute le journal, **mais le package peut rester en échec**. Si la panne survient à la validation avant la tâche, inspecter `ConnectionString`/métadonnées et ne pas affirmer que le journal a tourné sans le vérifier.

## Vérification

```sql
SELECT TOP (10) Etat,FichierSource,DateLog FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 16-05 - Observer un échec réel|Revenir à l’atelier]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au cours]]
