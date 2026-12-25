# Corrigé 28-06 — Régression et mesure

**Énoncé :** [[TP 28-06 - Régression et mesure]] · **Cours :** [[28 - Tests, debogage et performance]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : identifier une fonction lente ou incorrecte, écrire un test de non-régression et noter une mesure avant/après.

## Proposition

use std::time::Instant;
fn somme(n: u64) -> u64 { (0..=n).sum() }
#[test] fn resultat() { assert_eq!(somme(100), 5050); }
fn main() { let debut=Instant::now(); let v=somme(100_000); println!("{v} en {:?}", debut.elapsed()); }
// Répéter plusieurs fois et mesurer en --release, sans déduire une loi d’une mesure.

## Vérification
- Reprendre le critère : La mesure précise les conditions, la modification et le résultat ; test vert.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[28 - Index des TP]].
