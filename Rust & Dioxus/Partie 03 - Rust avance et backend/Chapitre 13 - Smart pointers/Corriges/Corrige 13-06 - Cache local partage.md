# Corrigé — TP 13-06 : Cache local partage

**Énoncé :** [[TP 13-06 - Cache local partage]] · **Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]

## Solution de référence
```rust
use std::{cell::RefCell, rc::Rc};
type Cache = Rc<RefCell<Vec<String>>>;
fn ajouter(c: &Cache, s: &str) { c.borrow_mut().push(s.to_owned()); }
fn lister(c: &Cache) -> Vec<String> { c.borrow().clone() }
fn main() {
    let a: Cache = Rc::new(RefCell::new(vec![]));
    let b = Rc::clone(&a);
    ajouter(&a, "un"); ajouter(&b, "deux");
    assert_eq!(lister(&a), vec!["un", "deux"]);
}
```

## Comprendre la démarche
Construire un cache local `Rc<RefCell<Vec<String>>>` partagé entre deux fonctions : `ajouter` et `lister`. Démontrer que les deux fonctions opèrent sur une même collection. Justifier pourquoi cette solution est mono-thread. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Deux ajouts via deux clones conduisent à une liste de longueur 2.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
