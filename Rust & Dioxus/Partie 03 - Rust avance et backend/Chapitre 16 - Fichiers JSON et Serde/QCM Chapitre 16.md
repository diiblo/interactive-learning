# QCM Chapitre 16

Cours : [[16 - Fichiers, JSON, Serde et configuration]] · La bonne réponse est marquée `[c]` selon la convention du coffre.

## Question 1
```quiz
Quel type est retourné par `fs::read_to_string` ?
[c] `io::Result<String>`
[ ] `Option<&str>`
[ ] `String` sans erreur
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 2
```quiz
Comment écrire en fin de fichier ?
[c] `OpenOptions` avec `append(true)`
[ ] `fs::write`
[ ] `fs::read`
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 3
```quiz
À quoi sert `Deserialize` ?
[c] Lire des données externes dans un type Rust
[ ] Compresser un fichier
[ ] Exécuter une requête SQL
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 4
```quiz
Que garantit Serde pour un champ titre `String` ?
[c] Le type texte, pas sa non-vacuité
[ ] Une longueur minimale
[ ] Une absence de doublons
[h] Justifie la réponse avec un exemple du chapitre.
```

## Question 5
```quiz
Quelle stratégie diminue les écrasements partiels ?
[c] Écrire un fichier temporaire puis renommer
[ ] Ajouter `unwrap()`
[ ] Relire avant de fermer
[h] Justifie la réponse avec un exemple du chapitre.
```
