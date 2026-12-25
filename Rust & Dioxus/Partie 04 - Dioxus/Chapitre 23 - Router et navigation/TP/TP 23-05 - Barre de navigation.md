# TP 23-05 — Barre de navigation

**Niveau :** Avancé · **Cours :** [[23 - Router, navigation et layouts]]

> [!warning] À faire avant correction
> Ne consulte pas [[Corrige 23-05 - Barre de navigation]] avant d’avoir testé ta propre version.

## Mission
Composer un composant NavBar réutilisé dans un shell parent, au-dessus du Router.

## Étapes de travail
1. Écrire le résultat attendu sur papier ; identifier la source des données et l’événement concerné.
2. Créer ou réutiliser une application Dioxus 0.7 ; programmer une première version minimale.
3. Vérifier avec `cargo check`, `dx serve` ; ouvrir l’interface et tester les interactions.
4. Corriger les erreurs ; noter une amélioration possible.

## Critères d'acceptation
- La navigation apparaît partout sans dupliquer le même menu dans chaque page.
- Les erreurs sont expliquées à l’utilisateur plutôt que provoquées par `panic!`.
- Le code reste lisible et la démonstration peut être reproduite.

## Questions pour progresser
1. Où se trouve l’état ? Qui le modifie ?
2. Comment montrer que le comportement est correct ?
3. Comment rendre ton composant plus facile à réutiliser ?

**Retour :** [[23 - Index des TP]].
