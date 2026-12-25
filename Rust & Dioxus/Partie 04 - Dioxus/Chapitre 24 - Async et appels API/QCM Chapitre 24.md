# QCM — Chapitre 24

Cours : [[24 - Asynchronisme, ressources et API]]

> [!tip] Répondre avant de consulter les explications. Les blocs `quiz` suivent le format des lots précédents.

### Question 1

```quiz
`use_resource` est utile pour…
A) Donnée asynchrone dérivée
B) Navigation
C) Couleur CSS
Answer: A
```

### Question 2

```quiz
`spawn` sert principalement à…
A) Lancer un travail ponctuel
B) Créer un fichier
C) Définir une route
Answer: A
```

### Question 3

```quiz
Une ressource retourne `None` quand…
A) Aucun résultat disponible
B) Toujours erreur HTTP
C) Succès garanti
Answer: A
```

### Question 4

```quiz
Une erreur réseau se traite avec…
A) Result
B) unwrap systématique
C) panic
Answer: A
```

### Question 5

```quiz
Quel outil décode du JSON ?
A) Serde
B) Cargo fmt
C) Routable
Answer: A
```

### Question 6

```quiz
Un résultat vide est-il une erreur HTTP ?
A) Toujours
B) Pas nécessairement
C) Jamais testé
Answer: B
```

## Réponses expliquées
1. **Il suit une future et ses dépendances.**
2. **Il exécute une future.**
3. **L’absence initiale correspond au chargement.**
4. **Le traitement d’erreur doit être explicite.**
5. **Serde désérialise vers des types Rust.**
6. **Séparer liste vide, erreur et chargement.**
