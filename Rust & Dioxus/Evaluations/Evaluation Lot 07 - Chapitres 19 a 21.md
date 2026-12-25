# Évaluation Lot 07 — Chapitres 19 à 21

**Préparation :** [[19 - Introduction a Dioxus et CLI]], [[20 - RSX, composants et CSS]], [[21 - Evenements et formulaires]].

**Durée indicative :** 60 à 90 min. Barème /100. Ne pas consulter les corrigés pendant l'épreuve.

## Partie A — Concepts (20 points)
1. Explique « déclaratif » avec un exemple RSX (5 pts).
2. Différencie `App`, `#[component]` et `rsx!` (5 pts).
3. Explique une prop et l'avantage d'un composant réutilisable (5 pts).
4. Distingue un événement et un signal (5 pts).

## Partie B — Construction (40 points)
Construis un écran de trois cartes de cours à partir d'un tableau Rust. Chaque carte a un titre et une description. Affiche les cartes dans une grille responsive avec un fichier CSS externe.
- Composants réutilisables (15)
- Boucle correcte et données non dupliquées (10)
- CSS chargé via assets (10)
- Sémantique lisible (5)

## Partie C — Interaction et validation (40 points)
Ajoute un formulaire avec un titre de tâche et une estimation en minutes. Après soumission :
- refuser un titre vide (10)
- refuser une estimation non numérique ou hors intervalle 1..=240 (10)
- afficher une confirmation avec le titre et la durée (10)
- ne pas recharger la page à la soumission (5)
- exécuter la vérification `cargo check` et documenter 2 essais (5)

## Auto-évaluation
- [ ] 80/100 ou plus
- [ ] Aucun message du compilateur ignoré
- [ ] Je sais expliquer chaque gestionnaire d'événement
- [ ] Je sais modifier les props sans réécrire le composant

> [!important] La validation dépend des essais effectués sur ton environnement. La formation n'exécute pas automatiquement ton code.
