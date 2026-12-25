---
type: correction
parcours: blazor
lot: 9
chapitre: 27
numero: "27.03"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 27.03 — Tester un clic

## Démarche de référence

Rendre le composant, récupérer `cut.Find("button")`, appeler `.Click()` deux fois et vérifier `cut.Find("[aria-label='compteur']").TextContent`. Aucun temps d’attente arbitraire.

## Vérification attendue

Les deux clics provoquent 4 puis 5, sans navigateur et sans base de données.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Un test bUnit valide un comportement de composant ; il ne remplace pas une recette API ou navigateur.

[[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.03 - Tester un clic|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
