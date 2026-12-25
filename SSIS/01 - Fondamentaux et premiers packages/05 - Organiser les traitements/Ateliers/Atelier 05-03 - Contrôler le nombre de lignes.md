---
title: "Atelier 05-03 - Contrôler le nombre de lignes"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-05]
---
# Atelier 05-03 - Contrôler le nombre de lignes

**Durée indicative :** 15 min · **Prérequis :** [[Chapitre 05 - Organiser les traitements]].

## Mission

Faire échouer un contrôle en cas de volume inattendu.

## Travail demandé

Après le Data Flow, ajoute `SQL_VerifierVolume` avec `02_controle_volume.sql` (seule l’instruction SQL, pas `USE`/`GO` dans Execute SQL Task). Teste le résultat avec 8 lignes, puis modifie temporairement le seuil attendu à 9.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

`THROW 50001, ... , 1` produit une erreur SQL lorsque la condition est vraie.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 05-03 - Contrôler le nombre de lignes]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
