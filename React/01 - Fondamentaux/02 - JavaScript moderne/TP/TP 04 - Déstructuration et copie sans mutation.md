# TP 04 — Déstructuration et copie sans mutation

**Chapitre :** 02 · **Niveau :** Consolidation

## Contexte

Le propriétaire d’un portfolio change de ville. L’ancien objet doit rester intact pour permettre une comparaison.

## Ta mission

Déclare `profil` avec un nom, une ville et des tags ; déstructure son nom ; crée un nouveau profil avec `ville: "Nantes"` et un tag supplémentaire. Affiche les deux profils et vérifie que la longueur initiale des tags reste 2.

## Point de départ

```js
const profil = { nom: 'Sofia', ville: 'Lille', tags: ['HTML', 'CSS'] };
```

## Critères de réussite

Le nouvel objet affiche Nantes et 3 tags ; l’ancien conserve Lille et 2 tags.

<details>
<summary>Indice (à consulter seulement si bloqué)</summary>

Pour les tags, créer aussi un nouveau tableau avec le spread.

</details>

## Avant de consulter le corrigé

- [ ] J’ai produit ma propre réponse ou mon propre programme.
- [ ] J’ai comparé le résultat aux critères de réussite.
- [ ] Je sais expliquer la méthode.

**Corrigé :** [[01 - Fondamentaux/02 - JavaScript moderne/Corriges/Corrige 04 - Déstructuration et copie sans mutation|ouvrir après avoir essayé]] · **Retour :** [[01 - Fondamentaux/02 - JavaScript moderne/00 - Parcours|parcours du chapitre]]
