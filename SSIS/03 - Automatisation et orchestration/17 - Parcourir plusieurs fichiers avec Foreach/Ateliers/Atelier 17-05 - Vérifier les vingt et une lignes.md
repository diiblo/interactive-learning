---
title: "Atelier 17-05 - Vérifier les vingt et une lignes"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-17]
---

# Atelier 17-05 - Vérifier les vingt et une lignes

**Durée estimée :** 30 min · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Situation et objectif

Prouver le chargement de trois fichiers sans se fier au seul rendu graphique.

## Travail à faire

1. Exécute `CH17_BoucleFichiers.dtsx` avec le dossier `Entree` canonique.
2. Vérifie trois journaux `CH17/SUCCES` ayant des nombres 7, 8, 6.
3. Requête la table cible groupée par `FichierSource`.
4. Vérifie le total attendu **21** et explique pourquoi les identifiants Ligne peuvent se répéter entre fichiers.

## Ce que tu dois prouver

```sql
SELECT RIGHT(FichierSource,CHARINDEX(N'',REVERSE(FichierSource))-1) AS Fichier,
       COUNT(*) AS Nb
FROM dbo.TauxBatch_16_18 GROUP BY FichierSource ORDER BY Fichier;
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 17-05 - Vérifier les vingt et une lignes]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]
