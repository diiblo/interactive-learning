---
title: "Atelier 28-06 - Justifier une optimisation mesurée"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-28]
---

# Atelier 28-06 — Justifier une optimisation mesurée

**Contexte :** [[Chapitre 28 - Optimiser les performances SSIS]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Choisir sur la base des mesures.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Rassemble tes durées réellement relevées pour référence, colonnes utiles, modes Lookup, Fast Load.
2. Calcule les médianes et débits en indiquant la formule utilisée.
3. Vérifie `03_28_controles_lecture.sql`, puis les 21 faits métier DW27 restés inchangés.
4. Écris une décision en 8 lignes : version retenue, gain mesuré, risque de reprise, limite de l’échantillon et prochain test à réaliser.

## Critères de validation

**Résultat attendu :** Une décision argumentée et reproductible ; 21 000 lignes de benchmark / 21 faits métier, aucune contamination.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 28-06 - Justifier une optimisation mesurée]] · [[Chapitre 28 - Optimiser les performances SSIS]].
