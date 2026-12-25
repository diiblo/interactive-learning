---
title: "Atelier 16-05 - Observer un échec réel"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-16]
---

# Atelier 16-05 - Observer un échec réel

**Durée estimée :** 30 min · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Situation et objectif

Différencier une erreur technique d’une source sans donnée.

## Travail à faire

1. Teste sur `Tests/taux_test_invalide.csv` (jamais dans le dossier `Entree`).
2. Relève le message de conversion de la colonne `Ligne = X`.
3. Assure-toi que l'erreur de conversion du Data Flow n'est pas silencieusement ignorée.
4. Observe la branche `Failure` et le journal d'échec, si elle peut s'exécuter.
5. Restaure ensuite `taux_lot_A.csv`.

## Ce que tu dois prouver

```sql
SELECT TOP (10) Etat,FichierSource,DateLog FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 16-05 - Observer un échec réel]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]
