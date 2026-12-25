---
title: "Atelier 30-02 - Dessiner les packages de la solution"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-30]
---

# Atelier 30-02 — Dessiner les packages de la solution

**Contexte :** [[Chapitre 30 - Concevoir une solution ETL complète]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Dessiner une architecture de packages maintenable.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Crée un schéma avec orchestrateur et packages enfants : Collecte/Qualif, Dimensions, Faits Historiques.
2. Décris les entrées/sorties et les paramètres de chacun.
3. Place des contraintes Success et une journalisation d’échec qui ne valide pas le traitement.
4. Note la distinction entre GUID métier et execution_id SSISDB.

## Critères de validation

**Résultat attendu :** Schéma présentant clairement les 3 étapes ordonnées et les contrats d’échec.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 30-02 - Dessiner les packages de la solution]] · [[Chapitre 28 - Optimiser les performances SSIS]].
