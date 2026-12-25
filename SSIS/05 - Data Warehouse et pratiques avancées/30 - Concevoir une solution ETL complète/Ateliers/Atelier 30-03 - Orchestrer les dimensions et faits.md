---
title: "Atelier 30-03 - Orchestrer les dimensions et faits"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-30]
---

# Atelier 30-03 — Orchestrer les dimensions et faits

**Contexte :** [[Chapitre 30 - Concevoir une solution ETL complète]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Charger les dimensions puis les faits.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Dans un projet SSDT de labo, prépare `PKG_Dimensions.dtsx` à partir des Data Flows du chapitre 26.
2. Dans `PKG_FaitsHistoriques.dtsx`, résous les dimensions date, canal et la version de devise **à la date**.
3. Après chaque chargement, lance `08_30_recette_lecture.sql` ; une vérification en échec doit bloquer la suite.
4. Valide le flux avec 21 lignes uniquement après le chargement réel des trois CSV.

## Critères de validation

**Résultat attendu :** 21 faits historisés, aucun orphelin, 0 duplicat sur `(FichierSource,Ligne)` et dimensions complètes.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 30-03 - Orchestrer les dimensions et faits]] · [[Chapitre 28 - Optimiser les performances SSIS]].
