# TP 08-06 - Analyseur sans copies

**Niveau :** Avancé · **Chapitre :** [[08 - References, slices et lifetimes]]

## Mission
Créer `fn parties(phrase: &str) -> Vec<&str>` qui renvoie les mots empruntés. Tester accents et espaces. Expliquer pourquoi le `Vec` ne doit pas survivre à la phrase.

## Déroulement conseillé
1. Reformuler l’objectif dans un commentaire.
2. Écrire le code dans un projet Cargo indépendant.
3. Tester au minimum un cas normal et un cas limite.
4. Exécuter `cargo fmt` et `cargo clippy` (si disponible).
5. Comparer uniquement après avoir terminé : [[Corrige 08-06 - Analyseur sans copies]].

## Critères d’acceptation
Mots corrects, avec les caractères Unicode préservés.

## Compte rendu personnel
- [ ] Mon programme compile
- [ ] J’ai vérifié le résultat
- [ ] Je peux expliquer les concepts en jeu sans relire le corrigé

**Corrigé :** [[Corrige 08-06 - Analyseur sans copies]] (à ouvrir après ton essai).
