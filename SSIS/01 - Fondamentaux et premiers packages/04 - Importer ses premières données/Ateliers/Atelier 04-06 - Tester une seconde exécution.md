---
title: "Atelier 04-06 - Tester une seconde exécution"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-04]
---
# Atelier 04-06 - Tester une seconde exécution

**Durée indicative :** 10 min · **Prérequis :** [[Chapitre 04 - Importer ses premières données]].

## Mission

Constater le comportement append d’une destination OLE DB.

## Travail demandé

Sur le jeu de démonstration (table à 8 lignes), relance **une fois** l’import sans vidage. Compare les volumes. Explique en une phrase la cause et propose une amélioration.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

Une OLE DB Destination en mode insertion ne supprime pas spontanément les anciennes lignes.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 04-06 - Tester une seconde exécution]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
