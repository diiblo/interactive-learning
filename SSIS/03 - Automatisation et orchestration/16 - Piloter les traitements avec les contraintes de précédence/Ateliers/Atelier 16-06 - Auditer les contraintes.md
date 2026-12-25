---
title: "Atelier 16-06 - Auditer les contraintes"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-16]
---

# Atelier 16-06 - Auditer les contraintes

**Durée estimée :** 25 min · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Situation et objectif

Contrôler les trois scénarios sans confondre résultats SSIS et résultats SQL.

## Travail à faire

1. Relance A une deuxième fois, puis vérifie qu'il existe toujours 7 lignes pour sa provenance.
2. Compare `Row Count`, le nombre de lignes SQL et les journaux de succès.
3. Inspecte les deux journaux les plus récents pour la provenance A.
4. Écris trois phrases expliquant `Success`, `Failure` et `Success + Expression`.

## Ce que tu dois prouver

```sql
SELECT COUNT(*) AS Nb FROM dbo.TauxBatch_16_18
WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv';
SELECT COUNT(*) AS ExecutionsSucces FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' AND Etat=N'SUCCES'
  AND RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv';
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 16-06 - Auditer les contraintes]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]
