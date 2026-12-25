---
title: "Atelier 28-02 - Réduire les colonnes transférées"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-28]
---

# Atelier 28-02 — Réduire les colonnes transférées

**Contexte :** [[Chapitre 28 - Optimiser les performances SSIS]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Mesurer l’effet d’un flux allégé.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Clone la version de référence sous `CH28_ColonnesUtiles.dtsx`.
2. Dans la source, sélectionne uniquement les champs du benchmark nécessaires à la destination et au diagnostic : aucune colonne de confort inutile.
3. Dans les composants, repère les sorties et colonnes non consommées. Supprime leur transport sans modifier le grain.
4. Exécute 3 fois avec reset de la table et compare les médianes avec les 3 essais de référence.

## Critères de validation

**Résultat attendu :** 21 000 lignes dans les deux variantes, mêmes rejets, et un tableau de médianes comparables.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 28-02 - Réduire les colonnes transférées]] · [[Chapitre 28 - Optimiser les performances SSIS]].
