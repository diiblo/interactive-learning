# Chapitre 14 — Promises, chaînage et async/await

> **Objectif :** écrire des opérations asynchrones lisibles, récupérer leurs résultats et traiter correctement les échecs.

## 1. Pourquoi une Promise ?

Une Promise représente une opération dont le résultat peut arriver plus tard. Elle est **en attente** (`pending`), puis **réussie** (`fulfilled`) ou **rejetée** (`rejected`). Une fois fixée, elle ne change plus d'état.

```js
const p = Promise.resolve(42);
p.then((valeur) => console.log(valeur));
console.log('synchrone');
// synchrone, puis 42
```

Le callback de `then` est exécuté comme microtâche, même pour une Promise déjà résolue.

## 2. Enchaîner les transformations

```js
Promise.resolve(10)
  .then((prix) => prix * 1.2)
  .then((ttc) => console.log(ttc))
  .catch((erreur) => console.error(erreur.message));
```

**Retourner** une valeur ou une Promise depuis `then` permet au maillon suivant d'en récupérer le résultat. Oublier `return` est un piège classique.

## 3. Traitement des échecs

```js
function chercherProduit(id) {
  if (id <= 0) return Promise.reject(new Error('Identifiant invalide'));
  return Promise.resolve({ id, nom: 'Stylo' });
}
chercherProduit(-1)
  .then(console.log)
  .catch((erreur) => console.log(erreur.message));
```

`catch` reçoit les rejets et exceptions des étapes précédentes. Un `catch` qui retourne une valeur **récupère** l'échec : l'étape suivante peut donc reprendre.

## 4. async/await : syntaxe pour attendre un résultat

```js
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function charger() {
  await attendre(100);
  return 'prêt';
}
charger().then(console.log);
```

Une fonction `async` **retourne toujours une Promise**. `await` suspend la suite de **cette fonction async**, pas toute l'application. Il ne permet pas d'utiliser une valeur avant qu'elle soit disponible.

## 5. try/catch/finally

```js
async function afficher() {
  try {
    const produit = await chercherProduit(1);
    console.log(produit.nom);
  } catch (erreur) {
    console.error('Échec :', erreur.message);
  } finally {
    console.log('Opération terminée');
  }
}
```

Dans du code réel, traiter l'erreur au niveau qui peut agir : afficher un message utile ou relancer le rejet, plutôt que l'ignorer.

## 6. Séquentiel ou parallèle ?

```js
const un = () => Promise.resolve(2);
const deux = () => Promise.resolve(3);
const [a, b] = await Promise.all([un(), deux()]);
```

`Promise.all` attend plusieurs opérations et rejette dès la première erreur rencontrée. Si les opérations sont indépendantes, les **lancer avant de les attendre** évite une attente inutile. `Promise.allSettled` conserve le résultat de chacune, même si certaines échouent. `Promise.all` **n'annule pas automatiquement** les opérations restantes.

## 7. Pièges classiques

- Ne pas oublier `await` lors de la lecture du résultat d'une fonction `async`.
- Ne pas oublier `return` dans un `.then()` de transformation.
- Ne pas laisser une Promise rejetée sans traitement.
- Ne pas confondre « parallèle » et « multithread » : les appels asynchrones peuvent se chevaucher, mais le calcul JavaScript reste exécuté selon l'environnement.
- Prévoir les erreurs avant de produire une interface qui promet un succès.

**Documentation :** [Utiliser les Promises — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Using_promises), [async function — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function).
