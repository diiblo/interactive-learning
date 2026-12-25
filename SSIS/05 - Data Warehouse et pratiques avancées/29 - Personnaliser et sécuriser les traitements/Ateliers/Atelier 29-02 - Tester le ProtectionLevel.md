---
title: "Atelier 29-02 - Tester le ProtectionLevel"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-29]
---

# Atelier 29-02 — Tester le ProtectionLevel

**Contexte :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Déployer un clone sans sauvegarder de secret.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Clone un package de laboratoire qui n’exécute aucune opération de production.
2. Dans ses propriétés, relève `ProtectionLevel`, puis sélectionne `DontSaveSensitive` pour le clone et explique ce que cela supprime.
3. Si un paramètre sensible fictif est requis au lancement, fournis-le via une source protégée plutôt qu’en dur.
4. Exécute le clone ; inspecte le package sauvegardé et les messages accessibles sans exposer la valeur.

## Critères de validation

**Résultat attendu :** Package cloné portable sans secret sauvegardé dans son contenu, et exécution documentée.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 29-02 - Tester le ProtectionLevel]] · [[Chapitre 28 - Optimiser les performances SSIS]].
