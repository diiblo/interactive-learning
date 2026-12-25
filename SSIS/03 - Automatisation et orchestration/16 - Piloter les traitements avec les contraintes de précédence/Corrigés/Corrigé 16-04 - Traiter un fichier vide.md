---
title: "Corrigé 16-04 - Traiter un fichier vide"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-16]
---

# Corrigé 16-04 - Traiter un fichier vide

**Énoncé :** [[Atelier 16-04 - Traiter un fichier vide]] · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Démarche et correction

Le fichier contient uniquement l'en-tête : `Flat File Source` retourne **zéro ligne**, Data Flow peut réussir et le compteur reste 0. L'expression `== 0` oriente vers `JournalVide`. Une flèche `Failure` ne se déclenche pas.

## Vérification

```sql
SELECT COUNT(*) AS NbVides FROM dbo.TauxBatch_16_18
WHERE RIGHT(FichierSource,LEN(N'taux_test_vide.csv'))=N'taux_test_vide.csv';
SELECT TOP (5) Etat,NbLignes FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' AND Etat=N'VIDE' ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 16-04 - Traiter un fichier vide|Revenir à l’atelier]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au cours]]
