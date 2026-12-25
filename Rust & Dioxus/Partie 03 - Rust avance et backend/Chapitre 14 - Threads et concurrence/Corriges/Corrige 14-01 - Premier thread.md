# Corrigé — TP 14-01 : Premier thread

**Énoncé :** [[TP 14-01 - Premier thread]] · **Cours :** [[14 - Threads, canaux et concurrence]]

## Solution de référence
```rust
use std::thread;
fn main() {
    let t = thread::spawn(|| 6 * 7);
    assert_eq!(t.join().unwrap(), 42);
}
```

## Comprendre la démarche
Lancer un thread qui calcule 6 × 7 et récupérer son résultat avec `join`. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Le programme affiche 42.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
