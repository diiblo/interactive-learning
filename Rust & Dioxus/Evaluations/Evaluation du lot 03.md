# Évaluation — Lot 03 (chapitres 07 à 09)

**Durée indicative :** 75 minutes · **Note :** /100 · **Sans corrigé ouvert pendant l’épreuve.**

## Partie A — Lecture de code (/20)
1. Décrire ce qui se passe quand une `String` est déplacée vers une autre variable (5).
2. Expliquer la différence entre `&String`, `&str` et `String` (5).
3. Pourquoi `fn f() -> &str { let x = String::from("a"); &x }` ne compile-t-il pas ? (5).
4. Distinguer dispatch statique (`impl Trait`) et dispatch dynamique (`&dyn Trait`) (5).

## Partie B — Construire un code (/40)
Créer une liste de `Document { titre: String, corps: String }`. (10)
Écrire `fn mot_initial(texte: &str) -> &str`, et `fn renommer(d: &mut Document, titre: &str)` (10).
Définir un trait `Resume` et l’implémenter sur `Document` (10).
Écrire une fonction générique `fn presenter<T: Resume>(valeur: &T)` et l’utiliser (10).

## Partie C — Cas limites et qualité (/20)
Ajouter des tests sur document vide, titre Unicode, tableau vide et emprunt après changement (5 points chacun).

## Partie D — Analyse (/20)
Expliquer dans un court compte rendu : où la propriété est détenue, où elle est empruntée, quand une String est justifiée et quels types ne doivent pas être copiés (5 points chacun).

## Barème
- 90–100 : maîtrise solide.
- 75–89 : acquis ; revoir les points faibles.
- 60–74 : refaire TP 07-05, 08-05 et 09-06.
- Moins de 60 : reprendre les chapitres avant le lot 04.

> [!note]- Pistes de correction (à ouvrir après l’épreuve)
> Une `String` déplacée ne peut plus être utilisée par l'ancien propriétaire ; `&str` est une vue ; une référence vers une variable locale ne peut pas être retournée ; un trait générique peut être utilisé avec le monomorphisme, tandis qu’un trait object utilise un appel dynamique.
>
> Le document doit être possédé dans `Vec<Document>` ; les fonctions de lecture prennent `&Document` ou `&str`, les fonctions d’écriture `&mut Document`. Des tests doivent prouver les comportements observables.
