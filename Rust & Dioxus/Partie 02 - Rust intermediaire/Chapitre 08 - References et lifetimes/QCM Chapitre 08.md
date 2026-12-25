# QCM Chapitre 08

**Usage :** blocs `quiz` au format des cours précédents ; sans plugin, ils restent lisibles en Markdown.

## Question 1
```quiz
Une annotation lifetime…
[c] décrit la relation de validité
[ ] prolonge la valeur locale
[ ] alloue en heap
[h] Elle ne change pas la durée réelle.
```

## Question 2
```quiz
Un &str est…
[c] une vue empruntée de texte UTF-8
[ ] toujours une String possédée
[ ] une liste modifiable
[h] Il ne possède pas les octets.
```

## Question 3
```quiz
Peut-on retourner &str vers une String locale ?
[c] Non
[ ] Oui toujours
[ ] Oui avec static
[h] La valeur locale disparaît.
```

## Question 4
```quiz
Avec deux &str en entrée, la signature du plus long utilise…
[c] un lifetime explicite partagé
[ ] un Mutex
[ ] une conversion en i32
[h] Il faut relier le retour aux entrées.
```

## Question 5
```quiz
Pourquoi éviter de conserver une référence dans un Vec qui survit à la String ?
[c] Elle deviendrait invalide
[ ] Le Vec perdrait son type
[ ] Les caractères changent
[h] La référence ne peut dépasser la source.
```
