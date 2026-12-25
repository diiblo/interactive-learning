---
title: "Atelier 16-02 - Initialiser le compteur"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-16]
---

# Atelier 16-02 - Initialiser le compteur

**Durée estimée :** 20 min · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Situation et objectif

Empêcher qu’un traitement vide récupère le compteur du traitement précédent.

## Travail à faire

1. Crée `User::NbChargees` (Int32, portée package, 0).
2. Avant la purge, ajoute une `Expression Task` `ResetNb` avec `@[User::NbChargees] = 0`.
3. Vérifie que `Row Count` pointe bien sur **cette** variable.
4. Prépare deux lancements successifs : le fichier A, puis le fichier vide.

## Ce que tu dois prouver

```sql
SELECT Etat,NbLignes,FichierSource FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' ORDER BY JournalId DESC;
```

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 16-02 - Initialiser le compteur]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]
