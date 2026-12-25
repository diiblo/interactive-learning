const produit = { id: 1, nom: "Clavier", prix: 49.9, stock: 3 };
produit.stock -= 1;
produit.categorie = "Informatique";
console.log(`Produit : ${produit.nom}`);
console.log(`Prix : ${produit.prix} €`);
console.log(`Stock : ${produit.stock}`);
console.log(`Catégorie : ${produit.categorie}`);
