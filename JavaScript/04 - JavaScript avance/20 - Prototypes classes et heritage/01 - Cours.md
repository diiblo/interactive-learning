# Chapitre 20 — Prototypes, classes, héritage et encapsulation

> **Objectif :** comprendre comment JavaScript partage des méthodes entre objets et construire des classes qui protègent leurs invariants.

## 1. Objets et délégation

```js
const produit = {nom: 'Clavier'};
console.log(produit.toString());
```

`produit` ne contient pas directement `toString`. Le moteur cherche la propriété dans sa **chaîne de prototypes**. La chaîne prend fin à `null`. Ce modèle s'appelle souvent *héritage prototypal* : une propriété absente de l'objet peut être trouvée sur l'objet dont il hérite.

Vérifie l'origine d'une propriété :

```js
console.log(Object.hasOwn(produit,'nom'));      // true
console.log(Object.hasOwn(produit,'toString')); // false
console.log(Object.getPrototypeOf(produit) === Object.prototype); // true
```

`Object.hasOwn()` teste uniquement les propriétés propres. L'opérateur `in` teste également celles accessibles via la chaîne de prototypes.

## 2. Construire un prototype partagé

```js
function Article(nom, prix) {
  this.nom = nom;
  this.prix = prix;
}
Article.prototype.description = function () {
  return `${this.nom} coûte ${this.prix} €`;
};
const a = new Article('Stylo', 2);
const b = new Article('Classeur', 4);
console.log(a.description());
console.log(a.description === b.description); // true
```

Le mot clé `new` crée un objet, le relie au prototype du constructeur, appelle le constructeur avec `this` lié au nouvel objet et retourne cet objet (sous réserve d'un retour explicite particulier). Les méthodes sur `.prototype` sont **partagées**, contrairement aux propriétés d'instance.

## 3. Construire une chaîne explicitement avec `Object.create`

```js
const utilisateur = {
  presenter() { return `Utilisateur : ${this.nom}`; }
};
const admin = Object.create(utilisateur);
admin.nom = 'Lina';
console.log(admin.presenter()); // Utilisateur : Lina
console.log(Object.getPrototypeOf(admin) === utilisateur); // true
```

Attention : `Object.create` **n'effectue pas de validation**. La fonction de fabrique doit initialiser les données et préserver les règles métier.

## 4. `class` : une syntaxe pratique sur les prototypes

```js
class Livre {
  constructor(titre, auteur) {
    if (!titre?.trim()) throw new Error('Titre requis');
    this.titre = titre;
    this.auteur = auteur;
  }
  decrire() {
    return `${this.titre} — ${this.auteur}`;
  }
  get etiquette() {
    return this.titre.toUpperCase();
  }
}
const livre = new Livre('Dune','Frank Herbert');
console.log(livre.decrire());
console.log(livre.etiquette); // accès à un getter sans ()
```

Une `class` ne transforme pas JavaScript en langage à héritage de classes au sens de Java ou C# : ses méthodes continuent à reposer sur les prototypes. Les méthodes d'une classe s'exécutent en mode strict.

## 5. Hériter et spécialiser avec `extends` et `super`

```js
class Personne {
  constructor(nom) { this.nom = nom; }
  presenter() { return this.nom; }
}
class Formateur extends Personne {
  constructor(nom, sujet) {
    super(nom); // initialise la classe parente
    this.sujet = sujet;
  }
  presenter() { return `${super.presenter()} enseigne ${this.sujet}`; }
}
console.log(new Formateur('Mina','JavaScript').presenter());
```

`extends` définit une relation de spécialisation ; `super()` initialise la base. Dans un constructeur dérivé, `super()` doit être appelé avant l'usage de `this`.

**Décision d'architecture :** préfère la **composition** si le lien « est un » n'est pas évident. Par exemple, une commande *contient* des articles : elle n'hérite pas d'un article.

## 6. Encapsulation avec un champ privé `#`

Un préfixe `_solde` est une convention, pas une véritable confidentialité. Les champs privés `#` sont imposés par le langage :

```js
class PorteMonnaie {
  #centimes = 0;
  ajouter(somme) {
    if (!Number.isSafeInteger(somme) || somme <= 0) {
      throw new RangeError('Montant invalide');
    }
    this.#centimes += somme;
  }
  get solde() { return this.#centimes; }
}
const p = new PorteMonnaie();
p.ajouter(250);
console.log(p.solde); // 250
// p.#centimes : erreur de syntaxe (accès illégal)
```

Une classe doit protéger ses **invariants** (ex. « solde non négatif ») à chaque opération. Un champ privé n'empêche pas qu'un programme malveillant manipule les données d'un backend via une API non sécurisée : il s'agit d'encapsulation du code.

## 7. Risques des références retournées

```js
class Groupe {
  #membres = [];
  ajouter(nom) { this.#membres.push(nom); }
  get membres() { return [...this.#membres]; }
}
```

Sans la copie dans `get membres`, l'appelant pourrait faire `groupe.membres.push(...)` et modifier l'état protégé sans appeler `ajouter`. Pour un tableau **d'objets**, il faut aussi considérer la copie des objets imbriqués.

## 8. Une classe n'est pas toujours nécessaire

Si tu veux seulement convertir une valeur, préfère une **fonction** :

```js
function eurosEnCentimes(euros) { return Math.round(euros * 100); }
```

Utilise une classe si plusieurs opérations doivent préserver un état et des règles. Utilise des objets littéraux pour de simples données. Évite les hiérarchies d'héritage profondes difficiles à comprendre.

## 9. Erreurs fréquentes

- Mettre une méthode dans le constructeur alors qu'elle peut être partagée sur le prototype.
- Confondre propriété propre et méthode héritée.
- Oublier `super()` avant `this` dans une classe dérivée.
- Supposer que `_champ` est réellement privé.
- Retourner une référence modifiable vers un tableau interne.
- Croire que `const` rend les propriétés de l'objet immuables.

## 10. Auto-vérification

1. Pourquoi deux instances partagent-elles une méthode déclarée sur le prototype ?
2. À quoi sert `Object.getPrototypeOf` ?
3. Que fait `new` ?
4. Comment se différencient un getter et une méthode classique ?
5. Quel intérêt y a-t-il à copier les lignes retournées par un panier ?

**Réponses attendues :** la méthode est trouvée sur le même objet prototype ; l'outil lit le prototype immédiat ; `new` crée et initialise une instance ; un getter se lit comme une propriété ; copier évite de contourner les règles métier.

**À pratiquer :** les six TP, du constructeur classique au panier encapsulé.

**Documentation :** https://developer.mozilla.org/fr/docs/Web/JavaScript/Inheritance_and_the_prototype_chain ; https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes/Private_elements
