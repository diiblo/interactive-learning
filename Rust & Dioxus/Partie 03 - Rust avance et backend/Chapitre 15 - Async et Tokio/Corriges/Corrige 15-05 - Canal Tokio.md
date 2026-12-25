# Corrigé — TP 15-05 : Canal Tokio

**Énoncé :** [[TP 15-05 - Canal Tokio]] · **Cours :** [[15 - Async await et Tokio]]

## Solution de référence
```rust
use tokio::sync::mpsc;
#[tokio::main]
async fn main() {
    let (tx, mut rx) = mpsc::channel(4);
    let producteur = tokio::spawn(async move {
        for n in 1..=3 { tx.send(n).await.unwrap(); }
    });
    let mut somme = 0;
    while let Some(n) = rx.recv().await { somme += n; }
    producteur.await.unwrap();
    assert_eq!(somme, 6);
}
```

## Comprendre la démarche
Faire envoyer les entiers 1,2,3 par une tâche Tokio via `tokio::sync::mpsc`. Le consommateur additionne toutes les valeurs jusqu’à fermeture du canal. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
La somme finale vaut 6.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
