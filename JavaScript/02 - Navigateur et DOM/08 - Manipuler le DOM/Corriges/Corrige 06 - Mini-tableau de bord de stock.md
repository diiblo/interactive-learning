# Corrigé 06 — Mini-tableau de bord de stock

> À lire après une tentative réelle du TP.

## Démarche

Une fonction de rendu séparée du calcul de résumé évite la duplication du code DOM.

## Solution JavaScript

```js
const produits = [
  { nom: 'Stylo', stock: 7 }, { nom: 'Cahier', stock: 0 }, { nom: 'Gomme', stock: 4 }
 ];
 const grille = document.querySelector('#catalogue');
 const resume = document.querySelector('#resume');
 function afficherProduits(liste) {
   grille.replaceChildren();
   if (liste.length === 0) {
     const vide = document.createElement('p');
     vide.textContent = 'Aucun produit';
     grille.append(vide);
     return;
   }
   for (const produit of liste) {
     const carte = document.createElement('article');
     carte.classList.add('carte');
     if (produit.stock === 0) carte.classList.add('important');
     const titre = document.createElement('h2');
     titre.textContent = produit.nom;
     const stock = document.createElement('p');
     stock.textContent = `En stock : ${produit.stock}`;
     carte.append(titre, stock);
     grille.append(carte);
   }
 }
 function mettreAJourResume(liste) {
   const ruptures = liste.filter((p) => p.stock === 0).length;
   resume.textContent = `${liste.length} produits, ${ruptures} rupture${ruptures > 1 ? 's' : ''}`;
 }
 afficherProduits(produits);
 mettreAJourResume(produits);
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP06-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP06-solution.js|le script solution]].

- [ ] Trois cartes et un résumé « 3 produits, 1 rupture » apparaissent.
- [ ] L’appel sur une liste vide affiche un message sans cartes obsolètes.
- [ ] Le rendu ne fait pas confiance à du HTML venu des données.

## Erreurs possibles

- Exécuter le script avant la construction du DOM.
- Injecter des chaînes de données dans `innerHTML` au lieu de créer du texte.

**Retour :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/TP/TP 06 - Mini-tableau de bord de stock|revenir à l’énoncé]].
