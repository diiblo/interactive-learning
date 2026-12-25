# QCM — Chapitre 22

Cours : [[22 - Signals, hooks et etat partage]]

> [!tip] Répondre avant de consulter les explications. Les blocs `quiz` suivent le format des lots précédents.

### Question 1

```quiz
Un Signal sert à…
A) Conserver un état réactif
B) Créer une route
C) Installer Rust
Answer: A
```

### Question 2

```quiz
Quelle méthode remplace une valeur ?
A) set
B) parse
C) fetch
Answer: A
```

### Question 3

```quiz
Quel hook calcule une valeur dérivée ?
A) use_memo
B) use_resource
C) Router
Answer: A
```

### Question 4

```quiz
Pour pousser un élément dans `Vec` stocké en Signal ?
A) write().push
B) read().push
C) set().push
Answer: A
```

### Question 5

```quiz
Un effet doit-il remplacer un calcul pur ?
A) Oui
B) Non
C) Toujours
Answer: B
```

### Question 6

```quiz
Pourquoi donner une clé à une liste dynamique ?
A) Identifier les éléments
B) Désactiver les événements
C) Trier automatiquement
Answer: A
```

## Réponses expliquées
1. **Il représente l’état mutable suivi par Dioxus.**
2. **`set()` modifie le Signal.**
3. **`use_memo` suit les dépendances réactives.**
4. **`write()` fournit l’accès mutable.**
5. **Préférer `use_memo` pour les dérivations.**
6. **La clé stabilise l’identité des nœuds.**
