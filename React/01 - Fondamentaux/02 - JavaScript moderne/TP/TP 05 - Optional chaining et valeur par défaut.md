# TP 05 — Optional chaining et valeur par défaut

**Chapitre :** 02 · **Niveau :** Approfondissement

## Contexte

Une API locale fictive retourne parfois un objet utilisateur incomplet ; l’affichage doit rester prévisible.

## Ta mission

Écris une fonction `emailOuDefaut(user)` renvoyant l’adresse de `user.contact.email`, ou `aucun email` si l’information manque. Écris une fonction `score(user)` renvoyant 0 par défaut, tout en conservant un score de 0 réellement fourni. Teste les quatre cas.

## Point de départ

```js
const tests = [
  { contact: { email: 'm@ex.fr' }, points: 0 },
  { contact: {}, points: 8 },
  {},
  null,
];
```

## Critères de réussite

Aucune exception ; résultat mail explicite ; les scores sont 0, 8, 0, 0.

<details>
<summary>Indice (à consulter seulement si bloqué)</summary>

Accéder à `user.contact.email` directement peut échouer si `user` ou `contact` manque.

</details>

## Avant de consulter le corrigé

- [ ] J’ai produit ma propre réponse ou mon propre programme.
- [ ] J’ai comparé le résultat aux critères de réussite.
- [ ] Je sais expliquer la méthode.

**Corrigé :** [[01 - Fondamentaux/02 - JavaScript moderne/Corriges/Corrige 05 - Optional chaining et valeur par défaut|ouvrir après avoir essayé]] · **Retour :** [[01 - Fondamentaux/02 - JavaScript moderne/00 - Parcours|parcours du chapitre]]
