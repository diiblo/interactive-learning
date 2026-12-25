---
title: "Atelier 30-05 - Prouver une reprise après incident"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-30]
---

# Atelier 30-05 — Prouver une reprise après incident

**Contexte :** [[Chapitre 30 - Concevoir une solution ETL complète]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Redémarrer sans changer le résultat métier.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Photographie les compteurs et une preuve des fichiers d’archive du scénario canonique.
2. Relance A/B/C à l’identique avec un nouveau GUID métier ; constate les nouvelles entrées de journal.
3. Sur dépôt **isolé**, substitue B entête seule puis C invalide et vérifie que les échecs empêchent la publication.
4. Compare l’état du Data Warehouse avant/après chaque tentative et documente les éventuels écarts.

## Critères de validation

**Résultat attendu :** Après relance nominale : 21 faits, 7 versions ; après incidents isolés : pas de faux succès ni de perte de la dernière version valide.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 30-05 - Prouver une reprise après incident]] · [[Chapitre 28 - Optimiser les performances SSIS]].
