# Corrigé — TP 13-04 : RefCell sans panique

**Énoncé :** [[TP 13-04 - RefCell sans panique]] · **Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]

## Solution de référence
```rust
use std::cell::RefCell;
fn incrementer(c: &RefCell<i32>) -> Result<(), String> {
    let mut v = c.try_borrow_mut().map_err(|_| "déjà emprunté".to_owned())?;
    *v += 1;
    Ok(())
}
fn main() {
    let c = RefCell::new(1);
    let garde = c.borrow();
    assert!(incrementer(&c).is_err());
    drop(garde);
    assert!(incrementer(&c).is_ok());
    assert_eq!(*c.borrow(), 2);
}
```

## Comprendre la démarche
Écrire une fonction qui tente d’emprunter mutuellement un `RefCell<i32>` avec `try_borrow_mut()`, et renvoie `Result<(), String>` au lieu de paniquer. Tester l’erreur en gardant un emprunt actif. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Une tentative incompatible renvoie `Err`.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
