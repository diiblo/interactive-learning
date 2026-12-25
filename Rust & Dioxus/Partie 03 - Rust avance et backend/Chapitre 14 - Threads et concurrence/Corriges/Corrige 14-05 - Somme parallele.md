# Corrigé — TP 14-05 : Somme parallele

**Énoncé :** [[TP 14-05 - Somme parallele]] · **Cours :** [[14 - Threads, canaux et concurrence]]

## Solution de référence
```rust
use std::thread;
fn main() {
    let ts: Vec<_> = (0..4).map(|k| {
        thread::spawn(move || ((k*25+1)..=(k*25+25)).sum::<i32>())
    }).collect();
    let somme: i32 = ts.into_iter().map(|t| t.join().unwrap()).sum();
    assert_eq!(somme, 5050);
}
```

## Comprendre la démarche
Diviser les nombres 1 à 100 inclus en quatre segments, calculer la somme de chacun dans un thread, puis agréger les résultats sans variable globale. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Somme totale : 5050.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
