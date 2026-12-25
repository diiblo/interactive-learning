# TP 23-06 — Carnet multipage

**Niveau :** Avancé · **Cours :** [[23 - Router, navigation et layouts]]

> [!warning] À faire avant correction
> Ne consulte pas [[Corrige 23-06 - Carnet multipage]] avant d’avoir testé ta propre version.

## Mission
Construire liste de notes, pages détaillées et page Aide. Gérer l’absence d’un ID.

## Étapes de travail
1. Écrire le résultat attendu sur papier ; identifier la source des données et l’événement concerné.
2. Créer ou réutiliser une application Dioxus 0.7 ; programmer une première version minimale.
3. Vérifier avec `cargo check`, `dx serve` ; ouvrir l’interface et tester les interactions.
4. Corriger les erreurs ; noter une amélioration possible.

## Critères d'acceptation
- Liens typés, URL directe fonctionnelle, aucun `unwrap()` sur l’ID métier.
- Les erreurs sont expliquées à l’utilisateur plutôt que provoquées par `panic!`.
- Le code reste lisible et la démonstration peut être reproduite.

## Questions pour progresser
1. Où se trouve l’état ? Qui le modifie ?
2. Comment montrer que le comportement est correct ?
3. Comment rendre ton composant plus facile à réutiliser ?

**Retour :** [[23 - Index des TP]].
