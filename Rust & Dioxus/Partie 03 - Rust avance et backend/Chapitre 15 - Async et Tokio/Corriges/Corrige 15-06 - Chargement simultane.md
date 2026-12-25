# Corrigé — TP 15-06 : Chargement simultane

**Énoncé :** [[TP 15-06 - Chargement simultane]] · **Cours :** [[15 - Async await et Tokio]]

## Solution de référence
```rust
use tokio::time::{sleep, Duration};
async fn charger(n: u32) -> Result<u32,String> {
    sleep(Duration::from_millis(10)).await;
    if n == 0 { Err("id nul".into()) } else { Ok(n) }
}
#[tokio::main]
async fn main() -> Result<(), String> {
    let (a,b,c) = tokio::join!(charger(10),charger(20),charger(30));
    let total = a? + b? + c?;
    assert_eq!(total, 60);
    assert!(charger(0).await.is_err());
    Ok(())
}
```

## Comprendre la démarche
Simuler trois téléchargements avec `sleep` et `Result<u32, String>`. Lancer trois futures avec `join!`, collecter les erreurs et calculer la somme uniquement lorsque les trois opérations réussissent. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Pour 10, 20, 30 la somme vaut 60 ; une valeur 0 provoque une erreur métier.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
