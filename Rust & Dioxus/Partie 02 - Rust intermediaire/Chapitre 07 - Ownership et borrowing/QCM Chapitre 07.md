# QCM Chapitre 07

**Usage :** blocs `quiz` au format des cours précédents ; sans plugin, ils restent lisibles en Markdown.

## Question 1
```quiz
Que se passe-t-il quand on affecte une String à une autre variable ?
[c] La propriété est déplacée
[ ] La chaîne est automatiquement copiée
[ ] La chaîne devient globale
[h] String n’implémente pas Copy.
```

## Question 2
```quiz
Quel paramètre convient pour lire sans posséder ?
[c] &str
[ ] String
[ ] &mut String
[h] Un emprunt immuable suffit.
```

## Question 3
```quiz
Combien d’emprunts mutables actifs sur la même valeur ?
[c] Un seul
[ ] Deux
[ ] Autant que voulu
[h] La règle protège contre l’aliasing mutable.
```

## Question 4
```quiz
Pourquoi éviter clone systématique ?
[c] Il peut dupliquer des données
[ ] Il invalide les entiers
[ ] Il détruit les variables
[h] Une copie explicite peut être coûteuse.
```

## Question 5
```quiz
Un i32 affecté à une nouvelle variable est généralement…
[c] copié
[ ] déplacé puis interdit
[ ] converti en String
[h] i32 implémente Copy.
```
