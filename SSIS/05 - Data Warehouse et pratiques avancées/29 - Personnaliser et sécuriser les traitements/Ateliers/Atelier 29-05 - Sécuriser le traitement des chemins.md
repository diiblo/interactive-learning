---
title: "Atelier 29-05 - Sécuriser le traitement des chemins"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-29]
---

# Atelier 29-05 — Sécuriser le traitement des chemins

**Contexte :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Refuser un chemin hors dossier.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Lis `07 - Ressources/28-30 - Performance et projet final/Code/VerifierFichierCsv.cs` et crée un Script Task sur le dossier de labo `Entree`.
2. Valide l’entrée canonique A avec le bon chemin absolu.
3. Teste `..`, un répertoire voisin `EntreeAutre`, `secret.txt` et un nom correct absent.
4. Note les limites face aux reparse points et aux modifications entre contrôle et ouverture ; ne prétends pas qu’un `StartsWith` seul constitue une sandbox.

## Critères de validation

**Résultat attendu :** Un fichier autorisé accepté, toutes les entrées invalides refusées avec message sans divulgation.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 29-05 - Sécuriser le traitement des chemins]] · [[Chapitre 28 - Optimiser les performances SSIS]].
