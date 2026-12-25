# Corrigé — TP 13-03 : Compteur Rc

**Énoncé :** [[TP 13-03 - Compteur Rc]] · **Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]

## Solution de référence
```rust
use std::rc::Rc;
fn main() {
    let a = Rc::new(String::from("rust"));
    let _b = Rc::clone(&a);
    assert_eq!(Rc::strong_count(&a), 2);
    { let _c = Rc::clone(&a); assert_eq!(Rc::strong_count(&a), 3); }
    assert_eq!(Rc::strong_count(&a), 2);
}
```

## Comprendre la démarche
Créer une valeur `Rc<String>`, la cloner deux fois et observer `Rc::strong_count` avant et après la disparition d’un clone dans un bloc. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Le nombre de propriétaires revient à 2 après la fin du bloc.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
