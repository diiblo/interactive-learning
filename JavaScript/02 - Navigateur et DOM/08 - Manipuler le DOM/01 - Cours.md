# Chapitre 08 — Comprendre et manipuler le DOM

> **Objectif :** transformer une page HTML existante en interface affichant des données JavaScript.

## 1. DOM : une représentation de la page

Le navigateur lit le HTML et construit un arbre d’objets : `document`, les éléments `h1`, `ul`, `li`, etc. Le JavaScript manipule les **nœuds**, et le navigateur affiche le résultat.

```html
<h1 id="titre">Bienvenue</h1>
<script src="app.js" defer></script>
```

```js
const titre = document.getElementById('titre');
titre.textContent = 'Mon catalogue';
```

Le navigateur possède `document`. **Node.js seul n’a pas de DOM** : les TP 08 et 09 s’ouvrent dans le navigateur.

## 2. Charger le script au bon moment

Avec `<script src="app.js" defer></script>`, le navigateur exécute le script après avoir analysé le HTML. Sans `defer`, un script placé trop tôt pourrait chercher un élément qui n’existe pas encore.

## 3. Sélectionner un élément

```js
const titre = document.getElementById('titre');
const bouton = document.querySelector('.bouton-principal');
const lignes = document.querySelectorAll('li');
```

- `getElementById` trouve un ID précis.
- `querySelector` renvoie le **premier** élément correspondant au sélecteur CSS, ou `null`.
- `querySelectorAll` renvoie une collection statique de nœuds correspondant au sélecteur.

Avant d’utiliser un nœud optionnel, vérifie sa présence : `if (titre) { ... }`.

## 4. Écrire du texte de manière sûre

```js
const message = document.querySelector('#message');
message.textContent = '<strong>Bonjour</strong>';
```

La page montrera les caractères `<strong>` comme du texte, pas une balise. **N’insère jamais une saisie utilisateur non maîtrisée dans `innerHTML`** : elle peut injecter du balisage indésirable et créer des failles de sécurité.

## 5. Créer et ajouter des nœuds

```js
const ul = document.querySelector('#produits');
const li = document.createElement('li');
li.textContent = 'Stylo';
ul.append(li);
```

Pour rendre toute une liste, utilise une boucle. Pense à vider un ancien rendu avant de réafficher les mêmes données :

```js
ul.replaceChildren();
for (const nom of ['Stylo', 'Cahier']) {
  const ligne = document.createElement('li');
  ligne.textContent = nom;
  ul.append(ligne);
}
```

## 6. Gérer CSS et attributs

```js
const alerte = document.querySelector('#alerte');
alerte.classList.add('important');
alerte.classList.remove('masque');
alerte.classList.toggle('visible');
```

```js
const image = document.querySelector('#photo');
image.setAttribute('alt', 'Photo d’un produit');
image.dataset.id = '42'; // data-id="42"
```

Privilégie les **classes CSS** à la répétition de styles `style.color`, `style.margin`, etc. Un `alt` pertinent aide les personnes qui utilisent un lecteur d’écran.

## 7. Structurer un rendu

Une application simple sépare les **données** (`produits`) et le **rendu** (`afficherProduits`). Ce découpage facilitera les événements au chapitre 09.

```js
const produits = [{ nom: 'Stylo', stock: 3 }];
function afficherProduits(liste) {
  const conteneur = document.querySelector('#catalogue');
  conteneur.replaceChildren();
  for (const p of liste) {
    const carte = document.createElement('article');
    carte.textContent = `${p.nom} — stock ${p.stock}`;
    conteneur.append(carte);
  }
}
afficherProduits(produits);
```

## 8. Debugger le DOM

Ouvre les outils de développement (F12) :

1. Onglet **Éléments** : inspecte les nœuds créés.
2. Onglet **Console** : détecte un `null`, une faute de frappe ou un script absent.
3. Mets `console.log(document.querySelector('#catalogue'))` pour vérifier un sélecteur.

**Erreurs fréquentes :** oublier `defer` ; écrire `#nom` au lieu de `nom` dans `getElementById` ; écraser l’affichage en boucle ; utiliser `innerHTML` pour des données non fiables.

## À pratiquer

Ouvre chaque fichier `CH08-TPxx-index.html` et compare ensuite avec la variante `-corrige.html` après avoir essayé.
