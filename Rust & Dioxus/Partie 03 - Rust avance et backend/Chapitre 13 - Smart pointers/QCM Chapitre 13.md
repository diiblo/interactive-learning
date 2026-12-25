# QCM Chapitre 13

**Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]] · La bonne réponse est marquée `[c]`, conformément aux lots précédents.

## Question 1
```quiz
`Box<T>` sert principalement à…
[c] posséder une valeur avec indirection sur le tas
[ ] partager automatiquement entre threads
[ ] supprimer toute allocation
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 2
```quiz
`Rc<T>` est utilisable entre threads ?
[c] non, il sert au partage mono-thread
[ ] oui sans condition
[ ] seulement pour les entiers
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 3
```quiz
`Arc<T>` garantit-il la mutabilité ?
[c] non, utiliser notamment un Mutex si nécessaire
[ ] oui toujours
[ ] oui seulement sous Windows
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 4
```quiz
`RefCell<T>` vérifie les emprunts…
[c] à l’exécution
[ ] uniquement au préprocesseur
[ ] jamais
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 5
```quiz
`Mutex` protège…
[c] une section critique
[ ] une connexion HTTP
[ ] la syntaxe
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 6
```quiz
Un cycle de `Rc` forts peut…
[c] empêcher la libération des objets
[ ] compiler plus vite
[ ] automatiquement disparaître
[h] Revois le cours et justifie ton choix avec un petit exemple.
```
