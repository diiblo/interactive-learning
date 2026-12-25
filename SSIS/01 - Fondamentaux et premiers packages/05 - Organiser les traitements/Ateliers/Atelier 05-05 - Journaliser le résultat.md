---
title: "Atelier 05-05 - Journaliser le résultat"
formation: SSIS
suivi_parcours: ssis-v3
tags: [ssis, atelier, chapitre-05]
---
# Atelier 05-05 - Journaliser le résultat

**Durée indicative :** 15 min · **Prérequis :** [[Chapitre 05 - Organiser les traitements]].

## Mission

Écrire une trace SQL du résultat du contrôle.

## Travail demandé

Configure un chemin vert vers `SQL_JournalSucces` et un chemin rouge vers `SQL_JournalErreur`. Exécute un test réussi puis un test raté. Interroge `dbo.JournalExecution`.

## Ce que tu dois remettre

Une capture d'écran ou un descriptif de la configuration, la requête SQL (si applicable) et un résultat observable. **Ne valide pas une étape seulement parce que le package est vert.**

<details>
<summary>Indice (à ouvrir seulement si nécessaire)</summary>

Chaque tâche Execute SQL utilise une instruction `INSERT dbo.JournalExecution (...) VALUES (...)`.

</details>

## Critères de réussite

- [ ] Je peux montrer le composant ou la requête concernée.
- [ ] J'ai vérifié le résultat prévu et noté les éventuels écarts.
- [ ] Je peux expliquer pourquoi le résultat est obtenu.

**Après avoir cherché :** [[Corrigé 05-05 - Journaliser le résultat]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
