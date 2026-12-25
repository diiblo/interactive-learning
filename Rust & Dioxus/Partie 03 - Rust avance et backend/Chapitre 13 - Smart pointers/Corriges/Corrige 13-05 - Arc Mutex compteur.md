# Corrigé — TP 13-05 : Arc Mutex compteur

**Énoncé :** [[TP 13-05 - Arc Mutex compteur]] · **Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]

## Solution de référence
```rust
use std::{sync::{Arc, Mutex}, thread};
fn main() {
    let c = Arc::new(Mutex::new(0u32));
    let mut ts = vec![];
    for _ in 0..4 {
        let c = Arc::clone(&c);
        ts.push(thread::spawn(move || {
            for _ in 0..250 { *c.lock().unwrap() += 1; }
        }));
    }
    for t in ts { t.join().unwrap(); }
    assert_eq!(*c.lock().unwrap(), 1000);
}
```

## Comprendre la démarche
Créer quatre threads qui incrémentent chacun 250 fois un compteur `Arc<Mutex<u32>>`, puis rejoindre tous les threads. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Le compteur final est exactement 1000.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
