---
type: correction
parcours: blazor
lot: 9
chapitre: 27
numero: "27.02"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 27.02 — Vérifier un rendu HTML

## Démarche de référence

Dans `BunitContext`, `Render<CounterBadge>(p => p.Add(x => x.InitialValue, 3))`, puis `Assert.Equal("3", cut.Find("[aria-label='compteur']").TextContent)`. Tester volontairement un 4 attendu pour observer le test rouge.

## Vérification attendue

Le composant rend le nombre 3 et une assertion échoue si l’affichage devient incorrect.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Un test bUnit valide un comportement de composant ; il ne remplace pas une recette API ou navigateur.

[[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.02 - Vérifier un rendu HTML|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
