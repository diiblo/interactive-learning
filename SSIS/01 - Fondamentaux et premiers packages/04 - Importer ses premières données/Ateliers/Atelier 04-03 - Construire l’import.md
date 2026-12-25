---
title: "Atelier 04-03 - Construire l’import"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-04]
---
# Atelier 04-03 - Construire l’import

**Durée indicative :** 25 min · **Prérequis :** [[Chapitre 04 - Importer ses premières données]].

## Mission

Transférer réellement les 8 lignes d’un CSV vers SQL Server.

## Travail demandé

Crée `CH04_ImporterTaux.dtsx` : Data Flow Task, Flat File Source sur `taux_change_tp.csv`, OLE DB Destination sur `SSIS_Lab.dbo.TauxChangeBruts`, et relie les quatre colonnes. Exécute le package **une seule fois** sur la table vide.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

Après avoir configuré le CSV, sélectionne `Mappings` côté destination.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 04-03 - Construire l’import]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
