# TP 22-02 — Score et reset

**Niveau :** Débutant · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!warning] À faire avant correction
> Ne consulte pas [[Corrige 22-02 - Score et reset]] avant d’avoir testé ta propre version.

## Mission
Afficher un score, bouton +10 et bouton remettre à zéro.

## Étapes de travail
1. Écrire le résultat attendu sur papier ; identifier la source des données et l’événement concerné.
2. Créer ou réutiliser une application Dioxus 0.7 ; programmer une première version minimale.
3. Vérifier avec `cargo check`, `dx serve` ; ouvrir l’interface et tester les interactions.
4. Corriger les erreurs ; noter une amélioration possible.

## Critères d'acceptation
- Après trois clics +10 : 30 ; après reset : 0.
- Les erreurs sont expliquées à l’utilisateur plutôt que provoquées par `panic!`.
- Le code reste lisible et la démonstration peut être reproduite.

## Questions pour progresser
1. Où se trouve l’état ? Qui le modifie ?
2. Comment montrer que le comportement est correct ?
3. Comment rendre ton composant plus facile à réutiliser ?

**Retour :** [[22 - Index des TP]].
