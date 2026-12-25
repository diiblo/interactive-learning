# Chapitre 21 — Références, immutabilité et programmation fonctionnelle

> **Objectif :** transformer des données de façon prévisible, sans modifier les valeurs détenues par une autre partie du programme.

## 1. Une variable objet contient une référence

```js
const fiche = {nom:'A'};
const alias = fiche;
alias.nom = 'B';
console.log(fiche.nom); // B
```

`const` empêche la variable `fiche` d'être réassignée, mais n'empêche pas l'objet d'être modifié. `alias` et `fiche` donnent accès au **même objet**. Ce comportement peut provoquer des bugs quand plusieurs composants ou services partagent un état.

## 2. Copier sans muter

```js
const original = {id:1,nom:'Stylo',prix:2};
const copie = {...original, prix:3};
console.log(original.prix); // 2
console.log(copie.prix);    // 3
console.log(original === copie); // false
```

Le spread d'objet crée une **copie superficielle**. Cela ne suffit pas pour toutes les structures :

```js
const client = {nom:'Lina', adresse:{ville:'Lyon'}};
const copieSuperficielle = {...client};
copieSuperficielle.adresse.ville = 'Paris';
console.log(client.adresse.ville); // Paris (modification involontaire)
```

La bonne méthode consiste à reconstruire chaque niveau à modifier :

```js
const nouveau = {
  ...client,
  adresse: {...client.adresse, ville:'Bordeaux'}
};
```

**Point important :** `JSON.parse(JSON.stringify(obj))` n'est pas une solution universelle : certains types et valeurs ne se sérialisent pas fidèlement. Utilise les copies ciblées et, quand adapté, `structuredClone` avec connaissance de ses limites.

## 3. Tableaux : distinguer mutation et transformation

| Méthode | Modifie le tableau d'origine ? |
|---|---|
| `push`, `splice`, `sort`, `reverse` | Oui |
| `map`, `filter`, `slice`, `concat` | Non |
| `toSorted`, `toReversed`, `toSpliced` | Non (environnements modernes) |

```js
const nombres = [4, 2, 7];
const tries = [...nombres].sort((a,b)=>a-b);
console.log(nombres, tries); // [4,2,7] [2,4,7]
```

Dans une application qui conserve un historique, une transformation sans mutation facilite le débogage : l'état précédent reste disponible.

## 4. Fonctions pures

Une fonction est *pure* si le résultat ne dépend que de ses entrées et si elle ne produit pas d'effet observable sur un état extérieur.

```js
function totalCentimes(lignes) {
  return lignes.reduce((total, l) => total + l.prixCentimes * l.quantite, 0);
}
const panier = [{prixCentimes:250, quantite:2}];
console.log(totalCentimes(panier)); // 500
```

La fonction ne lit ni l'heure, ni un compteur global, ni une API, et ne modifie pas `lignes`. On peut la tester rapidement. À l'inverse, lire `Date.now()` ou écrire dans `localStorage` dans la fonction ajoute des dépendances ou des effets externes.

## 5. `map`, `filter`, `reduce` comme pipeline

Pour un rapport de ventes, on veut conserver les commandes payées, récupérer leur montant, puis sommer :

```js
const commandes = [
  {id:1,statut:'payee',centimes:800},
  {id:2,statut:'brouillon',centimes:200},
  {id:3,statut:'payee',centimes:450},
];
const total = commandes
  .filter(c => c.statut === 'payee')
  .map(c => c.centimes)
  .reduce((somme,montant) => somme + montant, 0);
console.log(total); // 1250
```

Le `0` final est essentiel pour un tableau vide. Ne force pas l'usage de `reduce` si une boucle serait plus lisible ; la clarté du code compte davantage que le style.

## 6. Composer des fonctions simples

```js
const enleverEspaces = texte => texte.trim();
const mettreEnMinuscules = texte => texte.toLowerCase();
const normaliser = texte => mettreEnMinuscules(enleverEspaces(texte));
console.log(normaliser('  JAvAsCriPt  ')); // javascript
```

La composition aide à séparer chaque responsabilité : l'entrée, la transformation et la sortie. Les fonctions étant des valeurs, on peut les transmettre à d'autres fonctions.

## 7. `Object.freeze` et ses limites

```js
const utilisateur = Object.freeze({nom:'Noa',options:{theme:'clair'}});
// utilisateur.nom = 'Lina'; // TypeError en mode strict
utilisateur.options.theme = 'sombre'; // possible : objet interne non gelé
```

`Object.freeze` est **superficiel**. Ce n'est ni une protection d'API ni une garantie de structure totalement immuable. Dans les TP, nous utilisons surtout de **nouvelles valeurs** en sortie plutôt que de geler toutes les données.

## 8. Modéliser une évolution d'état

Une fonction de transition reçoit **l'état précédent** et **une action** et renvoie l'état suivant :

```js
function reduire(state, action) {
  if (action.type === 'ajouter') {
    return [...state, {id:action.id, nom:action.nom}];
  }
  if (action.type === 'retirer') {
    return state.filter(item => item.id !== action.id);
  }
  return state;
}
```

C'est une technique utile pour les paniers, les stocks, les interfaces web et les moteurs d'historique. Elle ne remplace pas la validation : dans un vrai inventaire, une action de vente doit refuser une quantité impossible.

## 9. Erreurs fréquentes

- Modifier `obj.propriete` en croyant que `const` protège l'objet.
- Modifier un objet imbriqué après une simple copie de premier niveau.
- Trier directement le tableau source avec `sort`.
- Oublier la valeur initiale de `reduce`.
- Utiliser des montants en décimales binaires sans réfléchir aux écarts d'arrondi : dans les TP, les montants sont en **centimes entiers**.
- Appeler « fonction pure » une fonction qui logue, écrit dans un fichier ou modifie un paramètre.

## 10. Auto-vérification

1. Pourquoi `const a = objet;` ne crée-t-il pas une copie ?
2. Comment modifier une adresse imbriquée sans toucher au client original ?
3. Quelle méthode choisir pour supprimer un élément sans mutation ?
4. Pourquoi la valeur initiale de `reduce` est-elle importante ?
5. Comment une fonction pure aide-t-elle les tests ?

**Réponses attendues :** affectation de référence ; copie des niveaux modifiés ; `filter` ; tableau vide ; absence d'état caché et d'effets externes.

**À pratiquer :** les six TP, jusqu'au réducteur de stock immuable.

**Documentation :** https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array ; https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze
