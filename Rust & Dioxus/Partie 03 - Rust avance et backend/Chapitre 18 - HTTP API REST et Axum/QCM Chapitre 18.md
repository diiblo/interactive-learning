# QCM Chapitre 18

Cours : [[18 - HTTP, API REST et Axum]] · La bonne réponse est marquée `[c]` selon la convention du coffre.

## Question 1
```quiz
Quelle méthode crée généralement une ressource ?
[c] POST
[ ] GET
[ ] DELETE
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 2
```quiz
Quel statut indique une création réussie ?
[c] 201
[ ] 404
[ ] 500
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 3
```quiz
Quel extracteur lit un corps JSON ?
[c] Json<T>
[ ] Path<T>
[ ] State<T>
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 4
```quiz
Un titre vide envoyé par le client devrait produire…
[c] 400 (ou 422 selon le contrat)
[ ] 500
[ ] 201
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 5
```quiz
Pourquoi éviter de bloquer Tokio longtemps ?
[c] Pour préserver la capacité de l’exécuteur à traiter les autres tâches
[ ] Pour éviter de compiler Rust
[ ] Parce que HTTP interdit SQLite
[h] Justifie la réponse avec un exemple du chapitre.
```
