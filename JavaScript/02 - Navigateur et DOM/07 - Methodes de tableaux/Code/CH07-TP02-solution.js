const produits = [
  { nom: 'Stylo', stock: 8 }, { nom: 'Cahier', stock: 2 },
  { nom: 'Gomme', stock: 0 }, { nom: 'Classeur', stock: 4 }
 ];
 const faibles = produits.filter((produit) => produit.stock <= 2);
 console.log('Stocks faibles :', faibles.map((p) => p.nom).join(', '));
 console.log('Inventaire initial :', produits.length);
