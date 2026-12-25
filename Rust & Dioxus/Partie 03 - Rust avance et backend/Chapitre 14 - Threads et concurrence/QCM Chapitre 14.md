# QCM Chapitre 14

**Cours :** [[14 - Threads, canaux et concurrence]] · La bonne réponse est marquée `[c]`, conformément aux lots précédents.

## Question 1
```quiz
`join()` sur un thread…
[c] attend sa fin et renvoie son résultat
[ ] lance un nouveau thread
[ ] crée un canal
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 2
```quiz
`move` sur une closure de thread…
[c] capture par déplacement selon les règles de Rust
[ ] copie forcément tout
[ ] libère immédiatement les valeurs
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 3
```quiz
`mpsc` désigne…
[c] plusieurs producteurs et un consommateur
[ ] plusieurs CPU par système
[ ] un seul processus
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 4
```quiz
L’ordre d’arrivée des messages de threads distincts est-il fixe ?
[c] non
[ ] oui toujours
[ ] seulement avec Mutex
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 5
```quiz
`Send` indique qu’un type…
[c] peut être transféré entre threads
[ ] est une future
[ ] possède une pile
[h] Revois le cours et justifie ton choix avec un petit exemple.
```

## Question 6
```quiz
Un interblocage survient notamment quand…
[c] deux threads attendent des verrous détenus l’un par l’autre
[ ] un thread calcule trop vite
[ ] un vecteur est vide
[h] Revois le cours et justifie ton choix avec un petit exemple.
```
