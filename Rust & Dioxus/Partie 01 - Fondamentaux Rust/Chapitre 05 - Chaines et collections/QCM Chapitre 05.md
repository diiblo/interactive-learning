# QCM — Chapitre 05

Blocs `quiz` (plugin **Better Quiz Box**, facultatif). Les bonnes réponses sont repérées par `[c]` comme dans le lot 01.

```quiz
<!-- id: rust0501 -->
Quelle collection a une taille dynamique ?

[c] Vec
[ ] [i32; 3]
[ ] tuple
[h] `Vec` peut grandir avec `push`.
```

```quiz
<!-- id: rust0502 -->
Quel résultat donne `vec![1].get(8)` ?

[ ] panic
[c] None
[ ] 0
[h] `get` retourne `Option`.
```

```quiz
<!-- id: rust0503 -->
Pourquoi ne peut-on pas utiliser `texte[0]` ?

[ ] Rust ne possède pas de chaînes
[c] UTF-8 a des caractères de taille variable
[ ] String est un entier
[h] Un index d’octet ne correspond pas toujours à un caractère.
```

```quiz
<!-- id: rust0504 -->
Quelle collection associe des clés à des valeurs ?

[c] HashMap
[ ] Vec
[ ] slice
[h] Une `HashMap` sert à la recherche par clé.
```

```quiz
<!-- id: rust0505 -->
Quelle méthode parcourt les mots séparés par espaces ?

[c] split_whitespace
[ ] chars
[ ] push
[h] `split_whitespace` produit les segments non vides.
```
