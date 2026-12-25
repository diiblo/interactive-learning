---
title: "Atelier 28-01 - Mesurer une référence"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-28]
---

# Atelier 28-01 — Mesurer une référence

**Contexte :** [[Chapitre 28 - Optimiser les performances SSIS]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Construire une référence reproductible.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Exécute `00_28_diagnostic_lecture.sql` ; note les compteurs de la cible métier avant le benchmark.
2. Crée `DW28_BenchLignes` via `01_28_preparer_benchmark.sql` puis un package `CH28_Benchmark.dtsx` avec source Flat File `benchmark_21000.csv` et destination OLE DB.
3. Définis les métadonnées (LotSynth entier, date ISO, taux décimaux) et configure les erreurs de conversion pour ne pas les ignorer.
4. Lance 3 fois : exécute `02_28_reset_benchmark.sql` avant chaque essai, mesure les durées réelles et saisis-les dans le modèle de benchmark.

## Critères de validation

**Résultat attendu :** Chaque essai charge exactement 21 000 lignes et ne modifie pas les 21 faits DW27. Trois durées réellement observées, pas inventées.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 28-01 - Mesurer une référence]] · [[Chapitre 28 - Optimiser les performances SSIS]].
