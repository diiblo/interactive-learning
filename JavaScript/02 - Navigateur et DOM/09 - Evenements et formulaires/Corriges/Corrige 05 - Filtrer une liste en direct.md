# Corrigé 05 — Filtrer une liste en direct

> À lire après une tentative réelle du TP.

## Démarche

On sépare **calcul du filtre** et **rendu du DOM**, ce qui facilite les futurs tests.

## Solution JavaScript

```js
const articles = ['Stylo', 'Cahier', 'Gomme', 'Classeur'];
 const recherche = document.querySelector('#recherche');
 const resultats = document.querySelector('#resultats');
 function afficher(liste) {
   resultats.replaceChildren();
   if (!liste.length) {
     const li = document.createElement('li');
     li.textContent = 'Aucun résultat';
     resultats.append(li);
     return;
   }
   for (const nom of liste) {
     const li = document.createElement('li');
     li.textContent = nom;
     resultats.append(li);
   }
 }
 recherche.addEventListener('input', () => {
   const texte = recherche.value.trim().toLowerCase();
   afficher(articles.filter((nom) => nom.toLowerCase().includes(texte)));
 });
 afficher(articles);
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP05-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP05-solution.js|le script solution]].

- [ ] Sans filtre, 4 articles s’affichent.
- [ ] « c » affiche Cahier et Classeur.
- [ ] Une requête absente affiche un message vide.

## Erreurs possibles

- Attacher plusieurs fois le même écouteur après un rendu.
- Oublier `preventDefault()` sur le formulaire ou utiliser un sélecteur incorrect.

**Retour :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/TP/TP 05 - Filtrer une liste en direct|revenir à l’énoncé]].
