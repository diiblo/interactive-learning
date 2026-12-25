# TP 24-06 — Mini navigateur de donnees

**Niveau :** Avancé · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!warning] À faire avant correction
> Ne consulte pas [[Corrige 24-06 - Mini navigateur de donnees]] avant d’avoir testé ta propre version.

## Mission
Créer une liste asynchrone et un filtre local ; afficher vide, erreur et résultats.

## Étapes de travail
1. Écrire le résultat attendu sur papier ; identifier la source des données et l’événement concerné.
2. Créer ou réutiliser une application Dioxus 0.7 ; programmer une première version minimale.
3. Vérifier avec `cargo check`, `dx serve` ; ouvrir l’interface et tester les interactions.
4. Corriger les erreurs ; noter une amélioration possible.

## Critères d'acceptation
- Recherche insensible à la casse ; liste vide distincte d’erreur ; pas de panique réseau.
- Les erreurs sont expliquées à l’utilisateur plutôt que provoquées par `panic!`.
- Le code reste lisible et la démonstration peut être reproduite.

## Questions pour progresser
1. Où se trouve l’état ? Qui le modifie ?
2. Comment montrer que le comportement est correct ?
3. Comment rendre ton composant plus facile à réutiliser ?

**Retour :** [[24 - Index des TP]].
