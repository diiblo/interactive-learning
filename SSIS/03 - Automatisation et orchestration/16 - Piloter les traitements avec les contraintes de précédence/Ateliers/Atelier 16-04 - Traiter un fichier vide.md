---
title: "Atelier 16-04 - Traiter un fichier vide"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-16]
---

# Atelier 16-04 - Traiter un fichier vide

**Durée estimée :** 25 min · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Situation et objectif

Démontrer qu’un flux sans ligne n’est pas nécessairement une erreur.

## Travail à faire

1. Sans changer le schéma, remplace `User::FichierCourant` par le chemin de `Tests/taux_test_vide.csv`.
2. Vérifie que `ResetNb` est exécuté avant le Data Flow.
3. Lance le package : la branche `JournalVide` doit tourner, la branche `JournalSucces` non.
4. Contrôle que le nombre de lignes avec cette provenance vaut zéro.

## Ce que tu dois prouver

```sql
SELECT COUNT(*) AS NbVides FROM dbo.TauxBatch_16_18
WHERE RIGHT(FichierSource,LEN(N'taux_test_vide.csv'))=N'taux_test_vide.csv';
SELECT TOP (5) Etat,NbLignes FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' AND Etat=N'VIDE' ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 16-04 - Traiter un fichier vide]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]
