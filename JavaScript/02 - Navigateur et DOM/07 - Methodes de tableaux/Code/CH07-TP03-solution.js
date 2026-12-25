const produits = [
  { id: 1, nom: 'Stylo', stock: 5 },
  { id: 2, nom: 'Cahier', stock: 1 },
  { id: 3, nom: 'Gomme', stock: 0 }
 ];
 function trouverProduit(id) {
   return produits.find((produit) => produit.id === id) ?? null;
 }
 const rupture = produits.some((produit) => produit.stock === 0);
 console.log('Recherche 2 :', trouverProduit(2)?.nom ?? 'introuvable');
 console.log('Recherche 99 :', trouverProduit(99));
 console.log('Rupture :', rupture);
