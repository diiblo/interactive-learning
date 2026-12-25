const inventaire = [
  { id: 1, nom: "Stylo", prix: 2, stock: 10 },
  { id: 2, nom: "Cahier", prix: 5, stock: 4 },
  { id: 3, nom: "Classeur", prix: 8, stock: 2 }
];
function trouverProduit(inventaire, id) {
  for (const produit of inventaire) {
    if (produit.id === id) return produit;
  }
  return null;
}
function vendre(inventaire, id, quantite) {
  if (!Number.isInteger(quantite) || quantite <= 0) return false;
  const produit = trouverProduit(inventaire, id);
  if (produit === null || produit.stock < quantite) return false;
  produit.stock -= quantite;
  return true;
}
function valeurStock(inventaire) {
  let valeur = 0;
  for (const produit of inventaire) {
    valeur += produit.prix * produit.stock;
  }
  return valeur;
}
console.log(`Vente stylos : ${vendre(inventaire, 1, 3)}`);
console.log(`Vente cahiers : ${vendre(inventaire, 2, 2)}`);
console.log(`Vente classeurs : ${vendre(inventaire, 3, 99)}`);
console.log(`Valeur du stock : ${valeurStock(inventaire).toFixed(2)} €`);
