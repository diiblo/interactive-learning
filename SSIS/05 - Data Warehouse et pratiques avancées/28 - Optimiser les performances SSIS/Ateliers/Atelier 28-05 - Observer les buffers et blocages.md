---
title: "Atelier 28-05 - Observer les buffers et blocages"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-28]
---

# Atelier 28-05 — Observer les buffers et blocages

**Contexte :** [[Chapitre 28 - Optimiser les performances SSIS]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Observer ce qui bloque un flux.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Active dans le laboratoire les informations de progression/débogage utiles et note les composants consommateurs.
2. Crée une variante comprenant une transformation bloquante de tri sur `(LotSynth,FichierSource,Ligne)` pour observer une éventuelle latence.
3. Compare à une variante sans tri ; surveille mémoire, avertissements de buffer/spool et nombre de lignes.
4. Restaure la variante de référence et explique pourquoi un tri obligatoire doit avoir une justification fonctionnelle.

## Critères de validation

**Résultat attendu :** Compte identique avec et sans tri, différences observées ou absence d’écart clairement documentée.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 28-05 - Observer les buffers et blocages]] · [[Chapitre 28 - Optimiser les performances SSIS]].
