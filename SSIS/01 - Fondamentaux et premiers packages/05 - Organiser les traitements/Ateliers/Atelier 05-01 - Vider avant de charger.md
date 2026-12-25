---
title: "Atelier 05-01 - Vider avant de charger"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-05]
---
# Atelier 05-01 - Vider avant de charger

**Durée indicative :** 12 min · **Prérequis :** [[Chapitre 05 - Organiser les traitements]].

## Mission

Obtenir un résultat stable après des exécutions répétées.

## Travail demandé

Dans une copie du package, ajoute `SQL_ViderStaging` avant le Data Flow. Lance le package deux fois. Note le volume après chaque lancement.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

Dans Execute SQL Task, choisir la base `SSIS_Lab` et la requête `TRUNCATE TABLE dbo.TauxChangeBruts;`.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 05-01 - Vider avant de charger]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
