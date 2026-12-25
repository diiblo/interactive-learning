---
title: "Atelier 05-04 - Observer la branche rouge"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-05]
---
# Atelier 05-04 - Observer la branche rouge

**Durée indicative :** 15 min · **Prérequis :** [[Chapitre 05 - Organiser les traitements]].

## Mission

Utiliser une contrainte `Failure` distincte d’un chemin de rejet de lignes.

## Travail demandé

Branche une tâche SQL `SQL_JournalErreur` sur la sortie **Failure** de `SQL_VerifierVolume`. Fais échouer volontairement le contrôle (seuil attendu 9), puis regarde quelles tâches s’exécutent.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

Dans Control Flow, ouvrir le menu de la flèche pour changer `Success` en `Failure`.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 05-04 - Observer la branche rouge]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
