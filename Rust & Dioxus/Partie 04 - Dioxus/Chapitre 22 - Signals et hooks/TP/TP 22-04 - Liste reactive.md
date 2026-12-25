# TP 22-04 — Liste reactive

**Niveau :** Intermédiaire · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!warning] À faire avant correction
> Ne consulte pas [[Corrige 22-04 - Liste reactive]] avant d’avoir testé ta propre version.

## Mission
Créer un champ et un bouton qui ajoutent des mots à une liste affichée.

## Étapes de travail
1. Écrire le résultat attendu sur papier ; identifier la source des données et l’événement concerné.
2. Créer ou réutiliser une application Dioxus 0.7 ; programmer une première version minimale.
3. Vérifier avec `cargo check`, `dx serve` ; ouvrir l’interface et tester les interactions.
4. Corriger les erreurs ; noter une amélioration possible.

## Critères d'acceptation
- Les éléments ajoutés restent affichés ; un champ vide ne produit pas d’entrée.
- Les erreurs sont expliquées à l’utilisateur plutôt que provoquées par `panic!`.
- Le code reste lisible et la démonstration peut être reproduite.

## Questions pour progresser
1. Où se trouve l’état ? Qui le modifie ?
2. Comment montrer que le comportement est correct ?
3. Comment rendre ton composant plus facile à réutiliser ?

**Retour :** [[22 - Index des TP]].
