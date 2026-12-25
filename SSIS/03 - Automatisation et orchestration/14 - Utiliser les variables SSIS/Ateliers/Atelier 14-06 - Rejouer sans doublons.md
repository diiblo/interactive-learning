---
title: "Atelier 14-06 - Rejouer sans doublons"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-14]
---

# Atelier 14-06 - Rejouer sans doublons

**Durée estimée :** 25 min · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Situation et objectif

Vérifier la stabilité à seconde exécution.

## Travail à faire

Exécuter CH14 une deuxième fois avec le même `User::LotId`; compter les lignes et comparer le bilan. Puis remplacer le LotId pour tester la portée sans vider les autres lots.

## Ce que tu dois prouver

Deux exécutions CH14_BASE → 7 lignes (non 14), bilan 7.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 14-06 - Rejouer sans doublons]] · [[Chapitre 14 - Utiliser les variables SSIS]]
