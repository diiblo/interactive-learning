# QCM Chapitre 15

**Cours :** [[15 - Async await et Tokio]] · La bonne réponse est marquée `[c]`, conformément aux lots précédents.

## Question 1
```quiz
`async fn` appelée sans `.await`…
[c] produit une future
[ ] termine toujours immédiatement son travail
[ ] lance un thread OS
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 2
```quiz
`await` suspend…
[c] la tâche en cours
[ ] obligatoirement tout le processus
[ ] tous les threads
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 3
```quiz
`tokio::join!`…
[c] fait progresser plusieurs futures concurrentes
[ ] crée forcément un thread par future
[ ] ignore les erreurs
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 4
```quiz
`tokio::spawn` retourne…
[c] un JoinHandle
[ ] toujours un String
[ ] un Mutex
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 5
```quiz
`tokio::time::timeout` renvoie à expiration…
[c] une erreur
[ ] un panic par définition
[ ] un entier négatif
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 6
```quiz
Dans une tâche async, une longue fonction bloquante…
[c] peut bloquer le thread exécutant d’autres tâches
[ ] accélère toujours tout
[ ] devient automatiquement asynchrone
[h] Revois le cours et justifie ton choix avec un petit exemple.
```
