# Évaluation — Lot 02 (chapitres 04 à 06)

**Durée suggérée :** 90 minutes · **Barème :** /20. Ne pas consulter les corrigés avant de terminer.

## A — Questions de compréhension (6 points)
1. Expliquer en une phrase la différence entre `return valeur;` et une expression finale `valeur` (2 pts).
2. Expliquer pourquoi `Vec<T>::get` est préférable à `[]` quand l'indice est incertain (2 pts).
3. Justifier le choix de `Option<String>` pour un numéro facultatif (2 pts).

## B — Exercice de programmation (10 points)
Créer une application CLI avec un `struct Etudiant { nom: String, notes: Vec<u8> }` :
- méthode `moyenne(&self) -> Option<f64>` renvoyant `None` si aucune note (4 pts) ;
- méthode `ajouter_note(&mut self, note: u8) -> bool` qui refuse les notes au-dessus de 20 (3 pts) ;
- afficher le nom, le nombre de notes et la moyenne ou « aucune note » (3 pts).

Cas à tester : aucune note, `[10, 14, 16]` donnant `13.33` après arrondi à deux décimales, refus de 25.

## C — Autonomie et tests (4 points)
- Écrire au moins deux tests `#[test]` (2 pts).
- Expliquer une modification qui permettrait de rechercher un étudiant par identifiant (2 pts).

## Corrigé méthodologique
> [!success]- À consulter après réalisation
> Une solution possible emploie `self.notes.iter().map(|&n| f64::from(n)).sum::<f64>() / self.notes.len() as f64` après avoir vérifié `is_empty()`. `ajouter_note` utilise `if note <= 20 { push ; true } else { false }`. Les tests doivent couvrir notes vides et note refusée.

## Bilan
- [ ] Je sais créer et appeler des fonctions.
- [ ] Je distingue les collections et leurs usages.
- [ ] Je sais écrire des structures avec des méthodes.
- [ ] Je suis prêt pour [[Projet 01 - Gestionnaire de contacts]].
