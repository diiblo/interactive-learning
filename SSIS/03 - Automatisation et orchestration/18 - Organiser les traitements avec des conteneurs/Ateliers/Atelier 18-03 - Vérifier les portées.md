---
title: "Atelier 18-03 - Vérifier les portées"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-18]
---

# Atelier 18-03 - Vérifier les portées

**Durée estimée :** 25 min · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Situation et objectif

Démontrer que les variables communes sont visibles dans les deux séquences.

## Travail à faire

1. Inspecte `User::FichierCourant` et `User::NbChargees` dans `Variables Window`.
2. Vérifie qu'elles sont créées avec la portée `Package`, pas à l'intérieur d'une seule séquence.
3. Dans la seconde séquence, ouvre une Expression Task de test en lecture ou le mapping d'un Execute SQL Task qui accède à `NbChargees`.
4. Écris pourquoi une variable locale à la première séquence serait inutilisable depuis la seconde.

## Ce que tu dois prouver

**Preuve :** capture des colonnes `Name`, `Scope`, `Data type` pour les deux variables.

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 18-03 - Vérifier les portées]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs]]
