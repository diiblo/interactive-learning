# Chapitre 15 — Programmation asynchrone et Tokio

> [!abstract] Objectif
> Utiliser `async`/`await` pour attendre des opérations d'entrée/sortie sans bloquer inutilement un thread, et organiser des tâches Tokio.

**Prérequis :** [[14 - Threads, canaux et concurrence]], [[10 - Option, Result et gestion des erreurs]]. **Suite :** chapitre 16 (lot suivant).

## 1. Pourquoi async ?
Un programme qui attend un réseau ou un délai peut faire avancer d'autres tâches. Un appel `async fn` produit une *future* ; il n'exécute pas automatiquement tout son travail. Il faut qu'une runtime comme Tokio la fasse progresser en la sondant. `await` suspend la tâche asynchrone, pas nécessairement le thread.

## 2. Créer un projet Tokio
```bash
cargo new laboratoire_tokio
cd laboratoire_tokio
cargo add tokio --features full
```
Le tutoriel emploie `full` pour simplifier l'apprentissage. Dans une application professionnelle, active seulement les fonctionnalités réellement nécessaires. Les commandes exigent une connexion pour télécharger les dépendances.

## 3. Premier programme asynchrone
```rust
use tokio::time::{sleep, Duration};
#[tokio::main]
async fn main() {
    println!("Début");
    sleep(Duration::from_millis(100)).await;
    println!("Fin");
}
```
`tokio::time::sleep` n'occupe pas activement le thread pendant l'attente, contrairement à `std::thread::sleep`.

## 4. Exécuter deux opérations ensemble
```rust
use tokio::time::{sleep, Duration};
async fn etape(n: u32) -> u32 {
    sleep(Duration::from_millis(50)).await;
    n * 2
}
#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(etape(2), etape(4));
    assert_eq!((a, b), (4, 8));
}
```
`join!` fait progresser plusieurs futures sur la tâche courante ; ce n'est pas une garantie de parallélisme sur plusieurs threads. `tokio::spawn` crée des tâches indépendantes gérées par la runtime.

## 5. Tâches, résultats et erreurs
```rust
#[tokio::main]
async fn main() {
    let t = tokio::spawn(async { 7 * 6 });
    let n = t.await.expect("tâche interrompue ou panique");
    println!("{n}");
}
```
Le `JoinHandle` peut échouer si la tâche panique ou est annulée. Quand la tâche retourne elle-même un `Result`, il faut traiter **les deux niveaux d'erreur**.

## 6. Timeouts et annulation
```rust
use tokio::time::{timeout, sleep, Duration};
#[tokio::main]
async fn main() {
    let r = timeout(Duration::from_millis(10), sleep(Duration::from_millis(100))).await;
    assert!(r.is_err());
}
```
Le `timeout` abandonne la future attendue lorsqu'il expire. L'annulation suppose que la future relâche correctement les ressources ; attention aux opérations qui auraient besoin d'un nettoyage métier.

## 7. Risques et stratégie de choix
- Évite les fonctions bloquantes (`std::thread::sleep`, calculs CPU longs) au milieu d'une tâche async : elles empêchent un thread d'exécuter d'autres tâches.
- Pour un calcul CPU lourd, envisage `spawn_blocking` ou un traitement dédié.
- La concurrence async s'appuie toujours sur ownership, `Send` lorsque nécessaire et une gestion explicite des erreurs.
- Un programme purement calculatoire n'a pas automatiquement intérêt à utiliser Tokio.

### Vérifie ta compréhension
Pourquoi deux appels `etape(2).await; etape(4).await;` ne se comportent-ils pas comme `tokio::join!(etape(2), etape(4))` ?

**Travaux :** [[15 - Index des TP]] · [[QCM Chapitre 15]] · [[Correspondances Chapitre 15]].

**Références :** [The Rust Book — Asynchronous Programming](https://doc.rust-lang.org/book/ch17-00-async-await.html) · [Tokio Tutorial](https://tokio.rs/tokio/tutorial).
