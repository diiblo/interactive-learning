# Corrigé — TP 13-01 : Box et valeur

**Énoncé :** [[TP 13-01 - Box et valeur]] · **Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]

## Solution de référence
```rust
fn doubler(n: &i32) -> i32 { *n * 2 }
fn main() {
    let v = Box::new(32);
    assert_eq!(doubler(&v), 64);
    println!("{}", doubler(&v));
}
```

## Comprendre la démarche
Créer un `Box<i32>` contenant 32, afficher la valeur puis retourner son double via `fn doubler(n: &i32) -> i32`. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
La sortie vaut `64`; la fonction emprunte la valeur.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
