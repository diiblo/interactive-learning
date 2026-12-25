---
title: "Atelier 28-03 - Comparer les modes du Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-28]
---

# Atelier 28-03 — Comparer les modes du Lookup

**Contexte :** [[Chapitre 28 - Optimiser les performances SSIS]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Comparer trois stratégies de Lookup.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Insère un Lookup après la conversion pour résoudre `CodeDeviseNet` vers `dbo.DW26_DimDevise.DeviseKey` ; confirme les 6 devises attendues.
2. Clone le Data Flow en `Full Cache`, `Partial Cache` et `No Cache`, en conservant source, destination et ordre identiques.
3. Vide `DW28_BenchLignes` avant chaque essai ; ne charge pas la table des faits du DW.
4. Mesure au moins 3 essais par mode, compte les No Match et note les conditions machines.

## Critères de validation

**Résultat attendu :** Les modes rendent 21 000 lignes et 0 non-match ; un mode n’est déclaré plus rapide que si des mesures le justifient.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 28-03 - Comparer les modes du Lookup]] · [[Chapitre 28 - Optimiser les performances SSIS]].
