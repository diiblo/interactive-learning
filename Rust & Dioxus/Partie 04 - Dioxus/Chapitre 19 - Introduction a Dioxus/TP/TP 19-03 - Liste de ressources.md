# TP 19-03 — Liste de ressources

**Niveau :** Intermédiaire · **Cours :** [[19 - Introduction a Dioxus et CLI]] · **Corrigé :** [[Corrige 19-03 - Liste de ressources]] (à consulter après tentative).

## Mission
Définir un tableau de 4 ressources Rust et l’afficher en liste à partir d’une boucle `for` dans `rsx!`.

## Travail demandé
1. Dans un projet Dioxus 0.7 web, prévoir les éléments et l'état nécessaires sur papier.
2. Écrire le code Rust en partant du projet minimal (pour les styles, ajouter `assets/main.css`).
3. Exécuter `cargo check` puis `dx serve` ; ouvrir l'interface.
4. Reproduire les cas normaux et limites ci-dessous et noter les résultats.

## Critères d'acceptation
- Modifier le tableau modifie la liste sans ajouter de lignes RSX.
- Le code est organisé et lisible, sans `unwrap()` sur une saisie utilisateur.
- La compilation réussit et le comportement est démontrable.

## Questions de recul
- Que se passe-t-il si tu changes une donnée d'entrée ?
- Quelle partie du code est responsable de l'affichage ?
- Comment tester un cas inhabituel sans tricher avec les résultats ?

**Retour :** [[19 - Index des TP]].
