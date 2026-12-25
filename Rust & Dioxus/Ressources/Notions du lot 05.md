# Mémo — Lot 05 : smart pointers, concurrence, async

| Objectif | Primitives |
|---|---|
| Propriété unique avec indirection | `Box<T>` |
| Propriété partagée mono-thread | `Rc<T>` |
| Propriété partagée inter-threads | `Arc<T>` |
| Emprunt intérieur surveillé à l’exécution | `RefCell<T>` |
| Accès mutable synchronisé | `Mutex<T>` |
| Envoi de messages inter-threads | `std::sync::mpsc` |
| Exécution de tâches asynchrones | `Tokio`, `async`, `.await` |
| Attentes concurrentes | `tokio::join!` |
| Délai maximal | `tokio::time::timeout` |

## Réflexes
- Avant d'utiliser un smart pointer : une simple référence suffit-elle ?
- Avant de créer un thread : ai-je besoin de parallélisme ou seulement d'I/O concurrentes ?
- Avant d'utiliser `unwrap()` : que se passe-t-il si le thread, le canal ou la tâche échoue ?

**Liens :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]] · [[14 - Threads, canaux et concurrence]] · [[15 - Async await et Tokio]].
