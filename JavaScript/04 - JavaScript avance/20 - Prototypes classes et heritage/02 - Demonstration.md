# Démonstration guidée — Passer d'un objet à une classe

**Objectif :** représenter un produit avec des règles simples puis une classe qui partage ses méthodes.

## Étape 1 — Objet littéral

```js
const article = {nom:'Stylo',prix:2,afficher(){return this.nom;}};
```

Pratique pour une seule donnée, mais recopier manuellement la méthode de nombreux articles n'est pas idéal.

## Étape 2 — Classe et validation

```js
class Article {
  constructor(nom,prix) {
    if(!nom?.trim() || !Number.isFinite(prix) || prix<0) {
      throw new Error('Article invalide');
    }
    this.nom=nom; this.prix=prix;
  }
  afficher(){return `${this.nom} : ${this.prix} €`;}
}
```

## Étape 3 — Comparer les instances

```js
const a=new Article('Stylo',2);
const b=new Article('Classeur',4);
console.log(a.afficher(), b.afficher());
console.log(a.afficher===b.afficher()); // true
console.log(Object.hasOwn(a,'afficher')); // false
```

La méthode se trouve sur `Article.prototype`.

## Étape 4 — Encapsuler une donnée sensible au métier

Remplace le champ public `prix` par `#prix` et expose un getter. Ajoute une méthode `changerPrix(nouveau)` qui valide la valeur.

## Étape 5 — Tester les entrées invalides

```js
try { new Article('',3); }
catch(e) { console.log(e.message); } // Article invalide
```

**Enchaîner :** [[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 01 - Partager une methode via prototype|TP 20-01]].
