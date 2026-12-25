# Corrigé — TP 14-04 : Plusieurs producteurs

**Énoncé :** [[TP 14-04 - Plusieurs producteurs]] · **Cours :** [[14 - Threads, canaux et concurrence]]

## Solution de référence
```rust
use std::{sync::mpsc, thread};
fn main() {
    let (tx, rx) = mpsc::channel();
    let mut ts = vec![];
    for x in 0..3 {
        let tx = tx.clone();
        ts.push(thread::spawn(move || tx.send(x).unwrap()));
    }
    drop(tx);
    let mut v: Vec<_> = rx.iter().collect();
    for t in ts { t.join().unwrap(); }
    v.sort();
    assert_eq!(v, [0,1,2]);
}
```

## Comprendre la démarche
Créer trois producteurs qui transmettent chacun un identifiant sur un canal `mpsc` ; collecter les résultats et les trier avant de vérifier leur contenu. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Le résultat trié vaut `[0,1,2]` sans supposer l’ordre d’arrivée.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
