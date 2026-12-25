---
title: "Atelier 16-03 - Charger et journaliser le succès"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-16]
---

# Atelier 16-03 - Charger et journaliser le succès

**Durée estimée :** 35 min · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Situation et objectif

Importer les sept lignes du premier fichier et enregistrer une preuve en SQL.

## Travail à faire

1. Configure `User::FichierCourant` sur le chemin complet de `taux_lot_A.csv`.
2. Contrôle le mapping des types, `FichierSource` et la destination `dbo.TauxBatch_16_18`.
3. Configure `PurgerFichier` avec `FichierSource = ?`, paramètre position `0`.
4. Lance le package et vérifie la ligne du journal `Etape=CH16,Etat=SUCCES,NbLignes=7`.
5. Enregistre la requête SQL de contrôle et son résultat.

## Ce que tu dois prouver

```sql
SELECT COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv';
SELECT TOP (5) Etat,NbLignes FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 16-03 - Charger et journaliser le succès]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]
