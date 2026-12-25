# Corrigé — TP 14-06 : File de resultats

**Énoncé :** [[TP 14-06 - File de resultats]] · **Cours :** [[14 - Threads, canaux et concurrence]]

## Solution de référence
```rust
use std::{collections::HashMap, sync::mpsc, thread};
fn main() {
    let (tx,rx) = mpsc::channel();
    let mut ts = vec![];
    for id in 1..=4 {
        let t = tx.clone();
        ts.push(thread::spawn(move || t.send((id,id*id)).unwrap()));
    }
    drop(tx);
    let resultats: HashMap<_,_> = rx.iter().collect();
    for t in ts { t.join().unwrap(); }
    assert_eq!(resultats.len(), 4);
    for id in 1..=4 { assert_eq!(resultats[&id], id*id); }
}
```

## Comprendre la démarche
Créer quatre travailleurs qui envoient `(id, resultat)` sur un canal. Le consommateur rassemble les résultats dans une `HashMap` et vérifie les calculs sans supposer l’ordre. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Les quatre résultats existent et chaque résultat vaut `id * id`.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
