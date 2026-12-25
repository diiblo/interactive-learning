---
title: "Atelier 29-06 - Tester un incident sans divulgation"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-29]
---

# Atelier 29-06 — Tester un incident sans divulgation

**Contexte :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Rédiger un compte rendu sans secret.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Simule sur dépôt isolé un CSV introuvable, une erreur de conversion et un accès refusé.
2. Capture code d’erreur, étape, exécution, horodatage et impacts ; ne copie ni mot de passe ni token ni connexion complète.
3. Vérifie qu’aucun chemin sensible n’apparaît dans un journal partagé.
4. Rédige trois mini-fiches d’incident, chaque fiche avec action de reprise et preuve.

## Critères de validation

**Résultat attendu :** 3 incidents diagnostiqués avec une piste de correction et sans divulgation de secret.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 29-06 - Tester un incident sans divulgation]] · [[Chapitre 28 - Optimiser les performances SSIS]].
