# Notions du lot 03

**Sources pédagogiques fournies :** le cours de programmation événementielle sert de modèle pour la progression « notions → exemples → exercices → mini-projets » et les notions de structures/fonctions ; le livre SQL sert surtout de modèle pour les mises en pratique cumulatives. Les règles précises d’ownership, lifetimes et traits proviennent de la documentation officielle Rust, et non de ces supports qui portent sur d’autres langages.

- [Ownership](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)
- [References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html)
- [Lifetimes](https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html)
- [Traits](https://doc.rust-lang.org/book/ch10-02-traits.html)
- [Generics](https://doc.rust-lang.org/book/ch10-01-syntax.html)

## Méthode
Avant de compiler, prédire qui possède chaque valeur, qui peut l'emprunter et si une fonction peut retourner sa référence. Puis compiler et confronter la prédiction aux diagnostics.
