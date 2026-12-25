# Corrigé — TP 15-01 : Premiere attente Tokio

**Énoncé :** [[TP 15-01 - Premiere attente Tokio]] · **Cours :** [[15 - Async await et Tokio]]

## Solution de référence
```rust
use tokio::time::{sleep, Duration};
async fn saluer() {
    sleep(Duration::from_millis(20)).await;
    println!("Rust async");
}
#[tokio::main]
async fn main() { saluer().await; }
```

## Comprendre la démarche
Installer Tokio puis écrire `async fn saluer()` qui attend 20 ms avant d’afficher un message. Appeler cette fonction depuis `#[tokio::main]`. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
La fonction affiche le message après une attente asynchrone.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
