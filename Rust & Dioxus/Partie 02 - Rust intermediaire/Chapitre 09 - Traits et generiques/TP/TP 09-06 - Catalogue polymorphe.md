# TP 09-06 - Catalogue polymorphe

**Niveau :** Avancé · **Chapitre :** [[09 - Traits, generiques et polymorphisme]]

## Mission
Créer `Vec<Box<dyn Resume>>` pour stocker des `Livre` et `Film`, parcourir puis afficher les résumés. Justifier `dyn` et `Box`.

## Déroulement conseillé
1. Reformuler l’objectif dans un commentaire.
2. Écrire le code dans un projet Cargo indépendant.
3. Tester au minimum un cas normal et un cas limite.
4. Exécuter `cargo fmt` et `cargo clippy` (si disponible).
5. Comparer uniquement après avoir terminé : [[Corrige 09-06 - Catalogue polymorphe]].

## Critères d’acceptation
Une collection contient les deux types et affiche les résumés; pas de `clone()` inutile.

## Compte rendu personnel
- [ ] Mon programme compile
- [ ] J’ai vérifié le résultat
- [ ] Je peux expliquer les concepts en jeu sans relire le corrigé

**Corrigé :** [[Corrige 09-06 - Catalogue polymorphe]] (à ouvrir après ton essai).
