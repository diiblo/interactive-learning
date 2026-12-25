# Évaluation Lot 10 — Chapitres 28 à 30

**Durée conseillée :** 90 minutes. **Barème :** 100 points. **Prérequis :** [[28 - Tests, debogage et performance]], [[29 - Applications web desktop et packaging]], [[30 - Architecture, Docker, CI CD et deploiement]].

## Partie A — Connaissances (30 points)
1. Donner un exemple unitaire, intégration et E2E et expliquer pourquoi ils ne sont pas interchangeables. (10)
2. Expliquer la différence entre `dx serve --desktop` et un package installable. (10)
3. Citer quatre risques à maîtriser pour un service fullstack déployé. (10)

## Partie B — Programmation (40 points)
Écrire une fonction `pourcentage(faites, total)` qui ne dépasse pas 100, ne panique pas pour zéro et est accompagnée d'au moins quatre tests (`0/0`, `3/4`, `10/3`, `1/1`). (20)

Rédiger un workflow CI qui lance format, lint et tests, et expliquer une limite propre à la compilation d'une cible desktop. (20)

## Partie C — Livraison (30 points)
Concevoir une checklist de publication de StudyFlow avec HTTPS, autorisations, migrations, sauvegardes, artefacts et rollback. (20)

Expliquer les différences entre site statique et service fullstack Dioxus. (10)

> [!answer]- Grille de correction
> A : tests de granularités différentes, packaging lié à la plateforme, risques de secrets/permissions/données/réseau.
> B : retour 0 si total=0, borne du numérateur, tests vérifiant les quatre cas ; CI : fmt/clippy/test et dépendances OS documentées.
> C : checklist exploitable et ordonnée, sauvegarde avant migration, vérifications serveur réelles et possibilité de retour arrière ; fullstack nécessite un processus serveur accessible, contrairement à une interface statique.

**Révision :** [[28 - Index des TP]] · [[29 - Index des TP]] · [[30 - Index des TP]]
