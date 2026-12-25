---
title: "Atelier 17-04 - Remettre le compteur à zéro"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-17]
---

# Atelier 17-04 - Remettre le compteur à zéro

**Durée estimée :** 25 min · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Situation et objectif

Empêcher l’accumulation des compteurs d’un fichier sur l’autre.

## Travail à faire

1. Place `Expression Task : ResetNb` **dans** Foreach avant la purge.
2. Configure `@[User::NbChargees] = 0`.
3. Observe `User::NbChargees` à la fin de trois tours ou les valeurs du journal `CH17`.
4. Explique le risque d'un reset situé avant le conteneur Foreach.

## Ce que tu dois prouver

```sql
SELECT RIGHT(FichierSource,LEN(N'taux_lot_A.csv')) AS Suffixe, NbLignes
FROM dbo.JournalBatch_16_18 WHERE Etape=N'CH17' AND Etat=N'SUCCES'
ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 17-04 - Remettre le compteur à zéro]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]
