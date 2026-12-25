---
title: "Atelier 17-06 - Prouver une relance idempotente"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-17]
---

# Atelier 17-06 - Prouver une relance idempotente

**Durée estimée :** 30 min · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Situation et objectif

Comparer deux exécutions sans créer de doublons.

## Travail à faire

1. Note les volumes SQL avant relance (A=7, B=8, C=6).
2. Relance le **même** package sans modifier les fichiers ni le dossier.
3. Vérifie que `COUNT(*)` reste 21 et que les journaux `CH17` ont augmenté.
4. Identifie précisément la clause `WHERE` responsable de la purge ciblée.

## Ce que tu dois prouver

```sql
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18;
SELECT Etape,Etat,COUNT(*) AS Traces FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH17' GROUP BY Etape,Etat;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 17-06 - Prouver une relance idempotente]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]
