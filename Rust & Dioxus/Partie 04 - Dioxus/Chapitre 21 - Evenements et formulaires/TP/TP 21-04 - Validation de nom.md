# TP 21-04 — Validation de nom

**Niveau :** Intermédiaire · **Cours :** [[21 - Evenements et formulaires]] · **Corrigé :** [[Corrige 21-04 - Validation de nom]] (à consulter après tentative).

## Mission
Créer un formulaire. Refuser une chaîne vide ou composée d’espaces et accepter une valeur non vide.

## Travail demandé
1. Dans un projet Dioxus 0.7 web, prévoir les éléments et l'état nécessaires sur papier.
2. Écrire le code Rust en partant du projet minimal (pour les styles, ajouter `assets/main.css`).
3. Exécuter `cargo check` puis `dx serve` ; ouvrir l'interface.
4. Reproduire les cas normaux et limites ci-dessous et noter les résultats.

## Critères d'acceptation
- «   » produit un message d’erreur ; « Ada » confirme.
- Le code est organisé et lisible, sans `unwrap()` sur une saisie utilisateur.
- La compilation réussit et le comportement est démontrable.

## Questions de recul
- Que se passe-t-il si tu changes une donnée d'entrée ?
- Quelle partie du code est responsable de l'affichage ?
- Comment tester un cas inhabituel sans tricher avec les résultats ?

**Retour :** [[21 - Index des TP]].
