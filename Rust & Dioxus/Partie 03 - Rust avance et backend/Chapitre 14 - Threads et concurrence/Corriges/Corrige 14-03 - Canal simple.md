# Corrigé — TP 14-03 : Canal simple

**Énoncé :** [[TP 14-03 - Canal simple]] · **Cours :** [[14 - Threads, canaux et concurrence]]

## Solution de référence
```rust
use std::{sync::mpsc, thread};
fn main() {
    let (tx, rx) = mpsc::channel();
    let t = thread::spawn(move || {
        for x in [2,4,6] { tx.send(x).unwrap(); }
    });
    let somme: i32 = rx.iter().sum();
    t.join().unwrap();
    assert_eq!(somme, 12);
}
```

## Comprendre la démarche
Un producteur envoie trois entiers sur un canal mpsc, le consommateur les additionne en itérant sur le récepteur. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
La somme de 2, 4 et 6 vaut 12.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
