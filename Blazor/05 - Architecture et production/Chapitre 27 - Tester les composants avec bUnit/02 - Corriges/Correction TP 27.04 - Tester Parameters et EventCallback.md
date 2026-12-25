---
type: correction
parcours: blazor
lot: 9
chapitre: 27
numero: "27.04"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 27.04 — Tester Parameters et EventCallback

## Démarche de référence

Définir `[Parameter] public string Libelle {get;set;} = "";` et `[Parameter] public EventCallback OnAction {get;set;}` ; `@onclick="OnAction"`. Dans bUnit, rendre avec `p.Add(x=>x.Libelle,"Sauver").Add(x=>x.OnAction,()=>appels++)` et vérifier `appels == 1`.

## Vérification attendue

Le test montre le texte fourni et exactement un appel du callback.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Un test bUnit valide un comportement de composant ; il ne remplace pas une recette API ou navigateur.

[[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.04 - Tester Parameters et EventCallback|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
