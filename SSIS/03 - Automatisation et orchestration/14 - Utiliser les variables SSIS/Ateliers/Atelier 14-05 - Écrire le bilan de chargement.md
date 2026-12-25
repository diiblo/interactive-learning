---
title: "Atelier 14-05 - Écrire le bilan de chargement"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-14]
---

# Atelier 14-05 - Écrire le bilan de chargement

**Durée estimée :** 25 min · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Situation et objectif

Utiliser un Execute SQL Task après succès du Data Flow.

## Travail à faire

Ajoute la tâche SQL de bilan sur flèche `Success`, SQL `VALUES (?,14,?)`, mappe `User::LotId` (0) et `User::NbLignes` (1).

## Ce que tu dois prouver

Une seule ligne BilanExecutionLot avec NbChargees=7.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 14-05 - Écrire le bilan de chargement]] · [[Chapitre 14 - Utiliser les variables SSIS]]
