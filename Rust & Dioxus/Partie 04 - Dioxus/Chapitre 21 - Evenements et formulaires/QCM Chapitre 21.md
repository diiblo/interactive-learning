# QCM — Chapitre 21

**Cours :** [[21 - Evenements et formulaires]]

> [!tip] Utilisation Obsidian
> Les questions utilisent des blocs `quiz` et restent lisibles en Markdown même sans plugin. En l’absence du plugin adapté, réponds avant de dérouler les réponses.

### Question 1

```quiz
Quel événement suit la saisie ?
A) oninput
B) onclick
C) onload
Answer: A
```

### Question 2

```quiz
Comment récupérer un champ texte ?
A) event.value()
B) event.read_file()
C) event.draw()
Answer: A
```

### Question 3

```quiz
Quel mécanisme conserve un état réactif ?
A) HashSet
B) use_signal
C) Box::new
Answer: B
```

### Question 4

```quiz
Pourquoi `prevent_default()` dans onsubmit ?
A) Éteindre Rust
B) Éviter la soumission native
C) Effacer les props
Answer: B
```

### Question 5

```quiz
Comment traiter un nombre entré ?
A) parse().unwrap() systématiquement
B) parse::<u8>().ok() + contrôle
C) L’ignorer
Answer: B
```

### Question 6

```quiz
Une validation côté interface suffit-elle à sécuriser le serveur ?
A) Oui
B) Non
C) Uniquement en desktop
Answer: B
```

## Corrigé à consulter après réponse

1. **A** — `oninput` suit la saisie.
2. **A** — `value()` lit la valeur saisie.
3. **B** — Un Signal est réactif.
4. **B** — Empêche la navigation par défaut.
5. **B** — Le texte peut être invalide.
6. **B** — La vérification côté serveur reste indispensable.
