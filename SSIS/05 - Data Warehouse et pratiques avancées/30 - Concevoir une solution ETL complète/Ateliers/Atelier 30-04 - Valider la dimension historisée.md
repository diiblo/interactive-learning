---
title: "Atelier 30-04 - Valider la dimension historisée"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-30]
---

# Atelier 30-04 — Valider la dimension historisée

**Contexte :** [[Chapitre 30 - Concevoir une solution ETL complète]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Tester le changement Type 2.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Confirme les 6 devises de base, puis la nouvelle version EUR pédagogique au 06/10/2026 en labo.
2. Exécute le contrôle de jointure temporelle du chapitre 27 puis `08_30_recette_lecture.sql`.
3. Identifie les quatre faits EUR antérieurs au 06/10 et les deux postérieurs.
4. Rejoue le même changement et constate qu’aucune version supplémentaire n’est créée.

## Critères de validation

**Résultat attendu :** 7 versions de dimensions dont 2 EUR ; 4 faits EUR ancienne version et 2 nouvelle ; reste stable à la relance.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 30-04 - Valider la dimension historisée]] · [[Chapitre 28 - Optimiser les performances SSIS]].
