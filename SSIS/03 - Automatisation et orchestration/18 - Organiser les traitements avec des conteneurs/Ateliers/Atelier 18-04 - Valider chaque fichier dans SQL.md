---
title: "Atelier 18-04 - Valider chaque fichier dans SQL"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-18]
---

# Atelier 18-04 - Valider chaque fichier dans SQL

**Durée estimée :** 35 min · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Situation et objectif

Utiliser une tâche SQL qui vérifie le résultat avant le journal de succès.

## Travail à faire

1. Dans `SEQ_VerifierEtJournaliser`, insère `Execute SQL Task : VerifierNombre`.
2. Colle l'extrait `CH18_VERIFIER` de `01_extraits_execute_sql_tasks.sql` sans `GO` ni `USE`.
3. Mappe paramètre 0 = `User::FichierCourant`, paramètre 1 = `User::NbChargees`.
4. Relie `VerifierNombre --Success--> JournalSucces`.
5. Lance une exécution complète et vérifie les traces `CH18/SUCCES`.

## Ce que tu dois prouver

```sql
SELECT Etape,Etat,FichierSource,NbLignes FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH18' ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 18-04 - Valider chaque fichier dans SQL]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs]]
