# Chapitre 14 — Threads, canaux et concurrence

> [!abstract] Objectif
> Réaliser des tâches concurrentes, transmettre des résultats entre threads et éviter les races de données.

**Prérequis :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]. **Suite :** [[15 - Async await et Tokio]].

## 1. Concurrence et parallélisme
La **concurrence** consiste à faire progresser plusieurs tâches sur une même période ; le **parallélisme** exécute effectivement plusieurs calculs au même moment. Un thread est un fil d'exécution géré par le système d'exploitation. Ne suppose pas que la sortie de plusieurs threads sera toujours dans le même ordre.

## 2. Lancer puis attendre un thread
```rust
use std::thread;
fn main() {
    let t = thread::spawn(|| 20 + 22);
    let valeur = t.join().expect("le thread a paniqué");
    println!("{valeur}");
}
```
`join()` attend la fin du thread et renvoie un `Result<T, _>` qui permet de remarquer une panique.

## 3. Déplacer les données avec `move`
```rust
use std::thread;
fn main() {
    let message = String::from("bonjour");
    let t = thread::spawn(move || message.len());
    println!("taille = {}", t.join().unwrap());
}
```
Le `String` est déplacé dans la closure ; il n'est plus utilisable dans le thread principal. Les règles d'ownership évitent les références pendantes.

## 4. Transmettre des messages avec mpsc
```rust
use std::{sync::mpsc, thread};
fn main() {
    let (tx, rx) = mpsc::channel();
    let t = thread::spawn(move || tx.send(21).expect("récepteur fermé"));
    let valeur = rx.recv().expect("émetteur fermé");
    t.join().expect("thread en erreur");
    println!("{}", valeur * 2);
}
```
`mpsc` signifie *multiple producer, single consumer* ; on peut cloner l'émetteur. `recv` bloque jusqu'à réception ou fermeture, `try_recv` ne bloque pas. Un canal ne remplace pas tous les verrous : il est pertinent quand des unités de travail s'échangent des messages.

## 5. Mémoire partagée, Mutex et Arc
Avec plusieurs threads qui modifient un état commun, utilise `Arc<Mutex<T>>` (voir chapitre 13). Le mutex sérialise l'accès à la section critique. Attention à ne pas effectuer d'opérations longues alors que la garde est détenue.

## 6. `Send`, `Sync` et erreurs de concurrence
- `Send` indique qu'une valeur peut être transférée entre threads.
- `Sync` indique que `&T` peut être partagé entre threads.
- Les types comme `Rc<T>` ne conviennent pas à un partage inter-threads ; utilise `Arc<T>` si la situation le justifie.
- Attention aux interblocages (deux verrous acquis dans des ordres opposés), à la famine et aux threads non rejoints.

## 7. Exemple : paralléliser une somme
```rust
use std::thread;
fn main() {
    let handles: Vec<_> = (0..4).map(|n| thread::spawn(move || (n * 10..n * 10 + 10).sum::<i32>())).collect();
    let total: i32 = handles.into_iter().map(|h| h.join().unwrap()).sum();
    assert_eq!(total, (0..40).sum());
    println!("{total}");
}
```
Pour de petits calculs, le coût de création des threads peut dépasser le gain. La concurrence doit répondre à un besoin mesuré.

### Vérifie ta compréhension
Que se passe-t-il si tous les émetteurs d'un canal sont détruits avant l'appel à `recv()` ?

**Travaux :** [[14 - Index des TP]] · [[QCM Chapitre 14]] · [[Correspondances Chapitre 14]].

**Référence :** [The Rust Book, chapitre 16](https://doc.rust-lang.org/book/ch16-00-concurrency.html).
