# Corrigé 28-03 — Doubles et injection

**Énoncé :** [[TP 28-03 - Doubles et injection]] · **Cours :** [[28 - Tests, debogage et performance]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : dissocier une fonction de service d’un dépôt de tâches ; utiliser un faux dépôt en test.

## Proposition

trait Compteur { fn taches(&self) -> usize; }
struct FauxDepot(usize);
impl Compteur for FauxDepot { fn taches(&self) -> usize { self.0 } }
fn resume<T: Compteur>(depot: &T) -> String { format!("{} tâches", depot.taches()) }
#[test] fn depot_factice() { assert_eq!(resume(&FauxDepot(3)), "3 tâches"); }

## Vérification
- Reprendre le critère : Le service est testable sans SQLite ni réseau.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[28 - Index des TP]].
