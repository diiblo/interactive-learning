---
title: "Atelier 04-05 - Lire une table AdventureWorks"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-04]
---
# Atelier 04-05 - Lire une table AdventureWorks

**Durée indicative :** 20 min · **Prérequis :** [[Chapitre 04 - Importer ses premières données]].

## Mission

Comparer un fichier plat à une source SQL Server existante.

## Travail demandé

Si `AdventureWorksDW2025` est restaurée, crée un package **séparé** avec `OLE DB Source` lisant `dbo.DimCurrency` (`CurrencyKey`, `CurrencyAlternateKey`, `CurrencyName`) et une OLE DB Destination vers `SSIS_Lab.dbo.DimCurrencyCopie`. Observe et note le nombre de lignes réellement importées.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

La base source et la base destination peuvent avoir des gestionnaires OLE DB différents.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 04-05 - Lire une table AdventureWorks]] · [[Chapitre 04 - Importer ses premières données|Retour au cours]]
