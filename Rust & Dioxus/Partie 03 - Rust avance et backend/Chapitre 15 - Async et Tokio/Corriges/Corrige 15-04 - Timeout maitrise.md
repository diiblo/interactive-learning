# Corrigé — TP 15-04 : Timeout maitrise

**Énoncé :** [[TP 15-04 - Timeout maitrise]] · **Cours :** [[15 - Async await et Tokio]]

## Solution de référence
```rust
use tokio::time::{timeout, sleep, Duration};
#[tokio::main]
async fn main() {
    let resultat = timeout(Duration::from_millis(10), sleep(Duration::from_millis(100))).await;
    match resultat {
        Ok(()) => println!("terminé"),
        Err(_) => println!("délai dépassé"),
    }
    assert!(resultat.is_err());
}
```

## Comprendre la démarche
Créer une opération de 100 ms, entourée d’un `timeout` de 10 ms. Gérer explicitement le cas d’expiration. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Le timeout produit une erreur, pas une panique.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
