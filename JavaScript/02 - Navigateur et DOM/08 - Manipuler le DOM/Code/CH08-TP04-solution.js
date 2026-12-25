const produits = [{ nom: 'Cahier', prix: 5 }, { nom: '<Promo>', prix: 8 }];
 const catalogue = document.querySelector('#catalogue');
 for (const produit of produits) {
   const article = document.createElement('article');
   article.classList.add('carte');
   const titre = document.createElement('h2');
   titre.textContent = produit.nom;
   const prix = document.createElement('p');
   prix.textContent = `${produit.prix} €`;
   article.append(titre, prix);
   catalogue.append(article);
 }
