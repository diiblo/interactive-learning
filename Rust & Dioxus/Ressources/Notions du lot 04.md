# Notions du lot 04 — Aide-mémoire

| Besoin | Rust |
|---|---|
| Résultat peut manquer | `Option<T>` |
| Opération peut échouer | `Result<T, E>` |
| Remonter l’erreur | `?` |
| Importer un chemin | `use` |
| Publier un élément | `pub` |
| Déclarer un module | `mod` |
| Emprunter pendant un parcours | `.iter()` |
| Modifier pendant un parcours | `.iter_mut()` |
| Transformer les éléments | `.map(...)` |
| Garder certains éléments | `.filter(...)` |
| Collecter en vecteur | `.collect::<Vec<_>>()` |

## Références
- [Book 07 — Modules](https://doc.rust-lang.org/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html)
- [Book 09 — Gestion des erreurs](https://doc.rust-lang.org/book/ch09-00-error-handling.html)
- [Book 13 — Itérateurs](https://doc.rust-lang.org/book/ch13-00-functional-features.html)

**Ancrage dans les sources fournies :** les chapitres *Gestion des erreurs*, *Fonctions* et *Fichiers* de « Programmation événementielle » motivent ici le traitement explicite des erreurs et la modularisation. Les opérations SQL du livre Jamie Chan seront abordées à partir du chapitre 17, et ne sont pas attribuées à ce lot.
