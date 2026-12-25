# Chapitre 19 — Portée, closures et `this`

> **Objectif :** expliquer où vivent les variables, pourquoi une fonction se souvient de son contexte et comment maîtriser le `this` d'une méthode.

## 1. Préparer les exemples

Tous les exemples du chapitre fonctionnent avec **Node.js**, sans dépendance. Crée `essai.js` et lance `node essai.js`. Le mode strict (`'use strict';`) rend notamment plus explicites certaines erreurs de contexte.

Le parcours vient après le chapitre 18 : tu connais les fonctions, les callbacks, les modules et les tableaux. Nous allons expliquer **comment JavaScript relie une fonction à son environnement**.

## 2. Portée globale, fonction et bloc

Une variable déclarée avec `let` ou `const` appartient au bloc dans lequel elle apparaît. Une fonction peut accéder aux variables des blocs qui l'entourent ; l'inverse est impossible.

```js
const categorie = 'outils';
function creerFiche(nom) {
  const reference = `${categorie}-${nom}`;
  if (nom) {
    const statut = 'valide';
    console.log(statut);
  }
  // console.log(statut); // ReferenceError : hors du bloc
  return reference;
}
console.log(creerFiche('stylo')); // outils-stylo
```

La variable `reference` est locale à `creerFiche`; `statut` n'existe que dans le bloc `if`. La **portée lexicale** dépend de l'endroit où la fonction est écrite, pas de l'endroit où on l'appelle. L'effet de masquage est courant :

```js
const mode = 'production';
function afficherMode() {
  const mode = 'test';
  return mode; // test : la variable locale masque la variable externe
}
```

**À éviter :** multiplier les variables globales mutables. Deux parties du programme peuvent se modifier mutuellement sans le vouloir.

## 3. Une closure capture son environnement

Une closure (fermeture) est une fonction associée à son environnement lexical. La fonction interne conserve accès aux variables externes, même après la fin de l'exécution de la fonction qui l'a créée.

```js
function creerRemise(pourcentage) {
  return function appliquer(prix) {
    return prix * (1 - pourcentage / 100);
  };
}
const remiseEtudiant = creerRemise(10);
const remiseFidelite = creerRemise(20);
console.log(remiseEtudiant(100)); // 90
console.log(remiseFidelite(100));  // 80
```

Il ne s'agit **pas d'une copie figée** de la valeur. Si la variable capturée change, les fonctions de la même fermeture voient cette évolution :

```js
function fabriquerCompteur() {
  let valeur = 0;
  return {
    incrementer() { valeur += 1; return valeur; },
    lire() { return valeur; }
  };
}
const a = fabriquerCompteur();
const b = fabriquerCompteur();
a.incrementer();
a.incrementer();
console.log(a.lire(), b.lire()); // 2 0
```

Les deux méthodes `incrementer` et `lire` de `a` partagent `valeur`. Les méthodes de `b` possèdent une **autre** variable `valeur`. C'est une forme simple d'encapsulation.

## 4. Attention aux closures créées dans une boucle

```js
const mauvaises = [];
for (var i = 0; i < 3; i++) {
  mauvaises.push(() => i);
}
console.log(mauvaises.map(f => f())); // [3, 3, 3]

const bonnes = [];
for (let j = 0; j < 3; j++) {
  bonnes.push(() => j);
}
console.log(bonnes.map(f => f())); // [0, 1, 2]
```

Avec `var`, une même liaison `i` est partagée ; avec `let`, chaque itération possède sa propre liaison. Avec `Array.map`, l'indice est aussi fourni comme argument, ce qui rend souvent le code plus simple.

## 5. Comprendre `this` : l'appel compte

Contrairement à une variable lexicale, `this` d'une **fonction normale** dépend généralement de sa manière d'être appelée.

```js
'use strict';
const employe = {
  nom: 'Amina',
  saluer() { return `Bonjour ${this.nom}`; }
};
console.log(employe.saluer()); // Bonjour Amina
const salutation = employe.saluer;
// salutation(); // TypeError : this est undefined en mode strict
```

Une méthode n'est pas définitivement « attachée » à son objet par sa déclaration. Après extraction, elle peut perdre son contexte.

## 6. `call`, `apply` et `bind`

```js
function afficherProjet(prefixe, suffixe) {
  return `${prefixe}${this.nom}${suffixe}`;
}
const projet = {nom: 'BookShelf'};
console.log(afficherProjet.call(projet, '[', ']'));     // [BookShelf]
console.log(afficherProjet.apply(projet, ['[', ']']));   // [BookShelf]
const liee = afficherProjet.bind(projet, '[');
console.log(liee(']'));                                // [BookShelf]
```

| Méthode | Effet | Arguments |
|---|---|---|
| `call` | exécute immédiatement | séparés |
| `apply` | exécute immédiatement | regroupés dans un tableau / objet assimilé |
| `bind` | renvoie une nouvelle fonction | préfixe facultativement des arguments |

On peut également appeler une méthode déjà liée plus tard, sans conserver l'objet à gauche. `bind` ne modifie pas la fonction d'origine.

## 7. Les fonctions fléchées et `this`

Les fonctions fléchées **n'ont pas leur propre `this`** : elles le récupèrent lexicalement. Elles sont très pratiques pour un callback qui doit conserver le contexte d'une méthode, mais **ne remplacent pas systématiquement les méthodes normales**.

```js
const equipe = {
  nom: 'Dev',
  membres: ['Ali', 'Noa'],
  afficher() {
    return this.membres.map(membre => `${this.nom} : ${membre}`);
  }
};
console.log(equipe.afficher()); // ['Dev : Ali', 'Dev : Noa']
```

Ici, `afficher` est une méthode normale ; la flèche transmise à `map` conserve son `this`. Écrire `afficher: () => ...` serait incorrect pour ce besoin. `call`, `apply` et `bind` ne peuvent pas changer le `this` lexical d'une flèche.

## 8. Exemple professionnel : limiter un nombre d'opérations

Un service doit permettre deux tentatives de vérification. Au lieu d'une variable globale, la closure peut garder le nombre de tentatives :

```js
function creerLimiteur(max) {
  let restantes = max;
  return () => {
    if (restantes <= 0) return false;
    restantes -= 1;
    return true;
  };
}
const autoriser = creerLimiteur(2);
console.log(autoriser(), autoriser(), autoriser()); // true true false
```

Ce code illustre l'état privé **local** ; il ne remplace pas une limitation serveur, distribuée ou persistante, nécessaire pour un service public.

## 9. Erreurs fréquentes et diagnostic

- Penser qu'une closure capture toujours une **valeur immuable** : elle capture une liaison lexicale.
- Extraire `objet.methode` puis perdre le `this` attendu.
- Employer `var` avec des callbacks différés dans une boucle.
- Écrire une méthode fléchée lorsque la lecture de `this` doit dépendre de l'objet.
- Croire qu'un état privé en closure remplace une authentification ou une règle de sécurité côté serveur.

## 10. Vérifier que tu as compris

1. Pourquoi deux compteurs fabriqués séparément n'ont-ils pas le même état ?
2. Que retourne une fonction qui capture une variable ensuite modifiée ?
3. Dans quel cas `bind` est-il utile ?
4. Quelle différence entre `call` et `apply` ?
5. Pourquoi une fonction fléchée peut-elle accéder au `this` de la méthode qui l'entoure ?

**Réponses attendues :** chaque fabrique crée un environnement indépendant ; la closure lit la liaison actuelle ; `bind` fixe un contexte pour un appel futur ; `call` prend des arguments séparés alors que `apply` les regroupe ; une flèche récupère lexicalement `this`.

**À pratiquer :** les six TP du chapitre, du préfixe conservé au limiteur d'opérations.

**Documentation :** https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Closures ; https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Function/bind
