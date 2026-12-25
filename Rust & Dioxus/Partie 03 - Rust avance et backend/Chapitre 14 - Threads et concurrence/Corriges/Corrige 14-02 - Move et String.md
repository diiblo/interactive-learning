# Corrigé — TP 14-02 : Move et String

**Énoncé :** [[TP 14-02 - Move et String]] · **Cours :** [[14 - Threads, canaux et concurrence]]

## Solution de référence
```rust
use std::thread;
fn main() {
    let msg = String::from("Bonjour");
    let h = thread::spawn(move || msg.len());
    assert_eq!(h.join().unwrap(), 7);
}
```

## Comprendre la démarche
Déplacer un `String` vers un thread avec `move`. Le thread renvoie sa longueur et le thread principal affiche le nombre obtenu. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
La longueur de `"Bonjour"` vaut 7 octets.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
