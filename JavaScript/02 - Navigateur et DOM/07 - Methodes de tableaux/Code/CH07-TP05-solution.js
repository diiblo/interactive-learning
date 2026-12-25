const produit = { id: 1, nom: 'Clavier', prix: 30, stock: 4 };
 const { nom, prix, stock } = produit;
 const promo = { ...produit, prix: prix - 3 };
 const catalogue = [promo, { id: 2, nom: 'Souris', prix: 15, stock: 6 }];
 console.log('Produit :', nom, prix, stock);
 console.log('Prix original :', produit.prix);
 console.log('Prix promo :', promo.prix);
 console.log('Nombre de produits :', catalogue.length);
