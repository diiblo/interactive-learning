# TP 20-05 — Grille responsive

**Niveau :** Avancé · **Cours :** [[20 - RSX, composants et CSS]] · **Corrigé :** [[Corrige 20-05 - Grille responsive]] (à consulter après tentative).

## Mission
Créer 4 cartes via une boucle, une classe `.grille` et un CSS `grid-template-columns` responsive.

## Travail demandé
1. Dans un projet Dioxus 0.7 web, prévoir les éléments et l'état nécessaires sur papier.
2. Écrire le code Rust en partant du projet minimal (pour les styles, ajouter `assets/main.css`).
3. Exécuter `cargo check` puis `dx serve` ; ouvrir l'interface.
4. Reproduire les cas normaux et limites ci-dessous et noter les résultats.

## Critères d'acceptation
- Les cartes passent sur plusieurs colonnes quand la fenêtre grandit.
- Le code est organisé et lisible, sans `unwrap()` sur une saisie utilisateur.
- La compilation réussit et le comportement est démontrable.

## Questions de recul
- Que se passe-t-il si tu changes une donnée d'entrée ?
- Quelle partie du code est responsable de l'affichage ?
- Comment tester un cas inhabituel sans tricher avec les résultats ?

**Retour :** [[20 - Index des TP]].
