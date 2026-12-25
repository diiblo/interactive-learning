# Évaluation — Lot 05

**Chapitres :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]] · [[14 - Threads, canaux et concurrence]] · [[15 - Async await et Tokio]]

## Partie A — Questions de compréhension (30 points)
1. Explique `Rc<T>` vs `Arc<T>` (5 points).
2. Explique pourquoi `RefCell<T>` peut paniquer au runtime (5 points).
3. Compare un échange par canal et un partage `Arc<Mutex<T>>` (5 points).
4. Différencie concurrence et parallélisme (5 points).
5. Explique ce que produit une fonction `async fn` avant son `await` (5 points).
6. Distingue `tokio::join!` et `tokio::spawn` (5 points).

## Partie B — Mini-défis (70 points)
- **20 points :** créer 4 threads qui incrémentent 250 fois le même compteur de manière sûre ; résultat = 1000.
- **20 points :** trois producteurs envoient chacun 3 valeurs sur un canal ; le consommateur calcule leur somme sans présumer de l'ordre.
- **30 points :** écrire une simulation Tokio de 3 chargements concurrents avec `Result`, timeout et gestion explicite de l'échec ; tester succès et erreur.

## Grille
- 40 points : exactitude et cas limites ; 30 points : ownership et sécurité ; 20 points : traitement des erreurs ; 10 points : code lisible et tests.

> [!warning] Validation
> Ne passe au lot 06 que lorsque tu peux expliquer tes choix techniques. Les solutions des TP du lot 05 servent de référence, pas de réponses à recopier pendant l'évaluation.
