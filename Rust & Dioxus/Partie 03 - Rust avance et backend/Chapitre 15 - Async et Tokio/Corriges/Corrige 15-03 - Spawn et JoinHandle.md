# Corrigé — TP 15-03 : Spawn et JoinHandle

**Énoncé :** [[TP 15-03 - Spawn et JoinHandle]] · **Cours :** [[15 - Async await et Tokio]]

## Solution de référence
```rust
#[tokio::main]
async fn main() {
    let ts: Vec<_> = (1..=3).map(|n| tokio::spawn(async move { n*n })).collect();
    let mut somme = 0;
    for t in ts { somme += t.await.unwrap(); }
    assert_eq!(somme, 14);
}
```

## Comprendre la démarche
Créer trois tâches avec `tokio::spawn`, chacune renvoyant le carré de son identifiant. Attendre les handles et sommer les résultats. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Pour les identifiants 1, 2 et 3, somme = 14.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
