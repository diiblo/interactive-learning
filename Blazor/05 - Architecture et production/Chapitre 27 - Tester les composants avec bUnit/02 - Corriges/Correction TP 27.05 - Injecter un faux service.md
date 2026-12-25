---
type: correction
parcours: blazor
lot: 9
chapitre: 27
numero: "27.05"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 27.05 — Injecter un faux service

## Démarche de référence

Enregistrer `Services.AddSingleton<IMessageSource>(new FauxMessageSource())` puis `Render<EtatChargement>()` et assertion. Si appel asynchrone, `cut.WaitForAssertion(...)`; éviter `Thread.Sleep`.

## Vérification attendue

Le test affiche « Prêt » et ne contacte ni API réelle ni SQL.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Un test bUnit valide un comportement de composant ; il ne remplace pas une recette API ou navigateur.

[[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.05 - Injecter un faux service|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
