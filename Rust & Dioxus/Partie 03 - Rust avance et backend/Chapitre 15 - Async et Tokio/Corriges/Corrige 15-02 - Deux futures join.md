# Corrigé — TP 15-02 : Deux futures join

**Énoncé :** [[TP 15-02 - Deux futures join]] · **Cours :** [[15 - Async await et Tokio]]

## Solution de référence
```rust
use tokio::time::{sleep, Duration};
async fn nombre(n: u32) -> u32 {
    sleep(Duration::from_millis(10)).await;
    n
}
#[tokio::main]
async fn main() {
    let (a,b) = tokio::join!(nombre(10), nombre(20));
    assert_eq!(a+b, 30);
}
```

## Comprendre la démarche
Créer deux fonctions asynchrones renvoyant 10 et 20 après une attente ; utiliser `tokio::join!` et vérifier la somme. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
La somme vaut 30.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
