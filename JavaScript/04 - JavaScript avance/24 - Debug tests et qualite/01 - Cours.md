# Chapitre 24 — Débogage, tests unitaires et qualité du code

> **Objectif :** détecter les défauts, écrire des tests fiables et maintenir le comportement attendu au fil des changements.

## 1. Reproduire avant de corriger

Une erreur observée doit devenir un scénario reproductible : **entrée → résultat attendu → résultat actuel**. Par exemple :

```js
function count(value) {
  return value || 10; // bug : 0 devient 10
}
```

Le correctif est `value ?? 10` si seules les valeurs `null` et `undefined` doivent provoquer le défaut. Un test avec `0` capture exactement l'ancien problème.

## 2. Lire la pile et inspecter les variables

Dans les DevTools du navigateur, place un point d'arrêt dans l'écouteur d'événement. Utilise l'onglet Sources pour examiner les valeurs et la pile d'appels, plutôt que d'ajouter des `console.log` partout. Dans Node, `node --inspect-brk fichier.mjs` permet de déboguer avec les outils compatibles.

`console.assert` peut aider ponctuellement, mais n'est pas un substitut à une suite de tests qui produit un vrai code de sortie en échec.

## 3. Tests unitaires avec `node:test`

Node.js fournit un exécuteur natif pour commencer sans dépendance :

```js
import test from 'node:test';
import assert from 'node:assert/strict';

function total(prices) { return prices.reduce((sum,p) => sum + p,0); }
test('la liste vide vaut zéro', () => { assert.equal(total([]),0); });
test('additionne les prix', () => { assert.equal(total([2,3]),5); });
```

Enregistre dans `total.test.mjs` puis lance `node --test total.test.mjs`. Un test compare un résultat réel à une **attente explicite**. Il doit échouer lorsqu'on introduit volontairement le bug qu'il est censé détecter.

## 4. Les trois familles de cas utiles

1. **Nominal :** la donnée habituelle fonctionne.
2. **Limite :** liste vide, zéro, quantité maximale, valeur identique.
3. **Erreur :** ID absent, statut inconnu, entrée non valide.

```js
assert.equal(parsePage('1'), 1);
assert.throws(() => parsePage('-2'));
```

Lance toujours les tests après avoir modifié un comportement. Tester uniquement le chemin heureux masque les régressions.

## 5. Temps et dépendances injectées

Un test dépendant de `Date.now()` peut changer de résultat entre deux exécutions. Préfère passer une horloge explicite :

```js
function overdue(due, now) {
  return due < now;
}
assert.equal(overdue('2026-10-30','2026-10-31'),true);
```

Le même principe s'applique aux appels HTTP et au stockage : injecte une fonction ou un adaptateur remplaçable par un faux en test.

## 6. Qualité et conception pour le test

Une fonction courte et pure est facile à vérifier. Une fonction qui lit le DOM, appelle le réseau, modifie des variables globales et formate la date dans le même bloc est beaucoup plus difficile à tester. Évite les effets secondaires cachés, les constantes magiques et les catch silencieux.

Pour la qualité quotidienne :

- Choisir des noms qui décrivent l'intention.
- Préférer `===` aux conversions implicites.
- Vérifier les paramètres aux frontières.
- Ne pas interpoler du texte utilisateur dans `innerHTML`.
- Réserver `try/catch` aux situations réellement récupérables ; un bug inattendu doit rester observable.
- Ne pas mélanger une erreur de logique, une erreur réseau et un accès refusé.

## 7. Tests de domaine et tests navigateur

Les TP de ce chapitre ciblent le domaine JavaScript sous Node. L'affichage, l'accessibilité du drag-and-drop et les interactions de KanbanJS exigent aussi une **recette dans un navigateur**. Les tests unitaires ne garantissent pas le rendu réel.

## Démonstration guidée

Reproduis le défaut `0 || 10`, écris le test qui échoue, remplace `||` par `??`, exécute la suite et explique en quoi le test empêche la régression.

## À savoir refaire

Écrire au moins un cas nominal, un cas limite, un cas d'erreur ; identifier une mutation inattendue ; et lancer `node --test` sans dépendance externe.

Retour au [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|parcours]].
