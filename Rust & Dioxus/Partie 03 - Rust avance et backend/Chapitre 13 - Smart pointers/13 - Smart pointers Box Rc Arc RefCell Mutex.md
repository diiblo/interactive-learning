# Chapitre 13 — Smart pointers : Box, Rc, Arc, RefCell et Mutex

> [!abstract] Objectif
> Choisir le bon mécanisme de possession et de partage des données en fonction du besoin, plutôt que copier sans réfléchir.

**Prérequis :** [[07 - Ownership, borrowing et mouvements]], [[08 - References, slices et lifetimes]], [[09 - Traits, generiques et polymorphisme]]. **Suite :** [[14 - Threads, canaux et concurrence]].

## 1. Comprendre les pointeurs intelligents
Une référence `&T` emprunte une valeur sans en devenir propriétaire. Un *smart pointer* est une structure qui porte une valeur ou une référence, souvent avec une politique de possession, de partage ou de synchronisation. Rust en fournit plusieurs dans `std`.

| Type | Usage | Attention |
|---|---|---|
| `Box<T>` | Stocker une donnée sur le tas avec un propriétaire unique | N'autorise pas le partage de propriété à lui seul |
| `Rc<T>` | Partager une valeur sur un **seul thread** par comptage de références | Pas `Send` ni `Sync` |
| `Arc<T>` | Partage par compteur atomique entre threads | Ne rend pas l'intérieur mutable automatiquement |
| `RefCell<T>` | Vérifier les règles d'emprunt à l'exécution | Emprunt incompatible = panique |
| `Mutex<T>` | Protéger l'accès mutable concurrent | Risque de contention et d'interblocage |

## 2. Box : propriété unique, allocation indirecte
```rust
fn main() {
    let nombre = Box::new(42);
    println!("{}", *nombre);
}
```
`Box` est utile pour des structures récursives dont la taille serait autrement inconnue à la compilation :
```rust
enum Liste { Vide, Noeud(i32, Box<Liste>) }
fn main() {
    let _liste = Liste::Noeud(1, Box::new(Liste::Noeud(2, Box::new(Liste::Vide))));
}
```

## 3. Rc : plusieurs propriétaires, un seul thread
```rust
use std::rc::Rc;
fn main() {
    let data = Rc::new(String::from("cours"));
    let autre = Rc::clone(&data);
    println!("{} - {} - {}", data, autre, Rc::strong_count(&data));
}
```
La donnée est libérée quand le dernier propriétaire fort disparaît. Pour éviter des cycles (A possède B qui possède A), utilise `Weak<T>` pour les liens qui ne doivent pas prolonger la durée de vie.

## 4. RefCell : mutabilité intérieure surveillée
```rust
use std::cell::RefCell;
fn main() {
    let compteur = RefCell::new(0);
    *compteur.borrow_mut() += 1;
    println!("{}", *compteur.borrow());
}
```
`RefCell` est à réserver à des situations où le compilateur ne peut pas prouver une propriété d'emprunt pourtant sûre. `borrow_mut()` peut paniquer si un emprunt incompatible est actif ; `try_borrow_mut()` fournit un `Result`.

## 5. Arc + Mutex : partage modifiable entre threads
```rust
use std::sync::{Arc, Mutex};
use std::thread;
fn main() {
    let compteur = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();
    for _ in 0..4 {
        let partage = Arc::clone(&compteur);
        handles.push(thread::spawn(move || {
            let mut garde = partage.lock().expect("mutex empoisonné");
            *garde += 1;
        }));
    }
    for h in handles { h.join().expect("thread terminé en erreur"); }
    println!("{}", *compteur.lock().expect("mutex empoisonné"));
}
```
La garde verrouille l'accès jusqu'à sa sortie de portée. Un `Mutex` peut devenir *empoisonné* lorsqu'un thread panique pendant qu'il détient le verrou. Ici `expect` le signale ; en production, décider explicitement de la stratégie de récupération.

## 6. Choix raisonné et erreurs fréquentes
- Ne remplace pas automatiquement `&T` par `Rc<T>` : emprunter suffit souvent.
- `Rc<RefCell<T>>` sert au partage mutable sur un seul thread, mais peut créer des cycles et paniquer à l'exécution.
- `Arc<Mutex<T>>` sert au partage mutable entre threads, pas à la performance magique.
- Réduis le temps pendant lequel un verrou est détenu ; évite de verrouiller dans un ordre variable.

### Vérifie ta compréhension
Pourquoi `Arc<Vec<i32>>` permet-il de partager la lecture entre threads, mais pas d'appeler simplement `push` sur la valeur partagée ?

**Travaux :** [[13 - Index des TP]] · [[QCM Chapitre 13]] · [[Correspondances Chapitre 13]].

**Référence :** [The Rust Book, chapitre 15](https://doc.rust-lang.org/book/ch15-00-smart-pointers.html).
