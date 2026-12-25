---
title: "Atelier 18-05 - Tester un échec sans le masquer"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-18]
---

# Atelier 18-05 - Tester un échec sans le masquer

**Durée estimée :** 30 min · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Situation et objectif

Observer l’état des séquences quand un fichier est invalide.

## Travail à faire

1. Copie le package CH18 dans un projet/labo de test, et configure Foreach sur un dossier ne contenant que `taux_test_invalide.csv`.
2. Donne au filtre la valeur `taux_test_invalide.csv` sans changer les métadonnées de colonnes.
3. Lance et observe l'erreur `Ligne=X` ; vérifie si la branche `Failure` journalise la panne.
4. Note l'état final du conteneur et du package ; restaure ensuite le dossier `Entree`.
5. N'active pas `ForceExecutionResult=Success` pour obtenir du vert.

## Ce que tu dois prouver

```sql
SELECT TOP (10) Etape,Etat,FichierSource FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH18' ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 18-05 - Tester un échec sans le masquer]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs]]
