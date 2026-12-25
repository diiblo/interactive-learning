---
title: "Atelier 16-01 - Dessiner les trois issues"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-16]
---

# Atelier 16-01 - Dessiner les trois issues

**Durée estimée :** 25 min · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Situation et objectif

Créer des branches distinctes pour la réussite, le cas vide et une panne technique.

## Travail à faire

1. Dans `CH16_Decisions.dtsx`, ajoute `DFT_Importer` et trois tâches `Execute SQL Task` nommées `JournalSucces`, `JournalVide`, `JournalEchec`.
2. Relie les trois tâches au Data Flow ; règle `Success` sur les deux premières et `Failure` sur la troisième.
3. Sur chaque branche `Success`, choisis `Expression and Constraint` et saisis respectivement `@[User::NbChargees] > 0` et `@[User::NbChargees] == 0`.
4. Sur une feuille ou capture, indique pour chaque cas quelle branche doit être activée.

## Ce que tu dois prouver

| Cas | Branche attendue |
|---|---|
| 7 lignes + DFT réussi | `JournalSucces` |
| 0 ligne + DFT réussi | `JournalVide` |
| DFT échoué | `JournalEchec` |

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 16-01 - Dessiner les trois issues]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]
