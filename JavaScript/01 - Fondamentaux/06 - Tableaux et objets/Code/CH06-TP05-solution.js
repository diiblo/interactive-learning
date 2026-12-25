const produits = [{ id: 1, nom: "Cahier", stock: 5 }];
function vendreProduit(produits, id, quantite) {
  if (!Number.isInteger(quantite) || quantite <= 0) return false;
  for (const produit of produits) {
    if (produit.id === id) {
      if (produit.stock < quantite) return false;
      produit.stock -= quantite;
      return true;
    }
  }
  return false;
}
console.log(`Vente 2 : ${vendreProduit(produits, 1, 2)}`);
console.log(`Vente 4 : ${vendreProduit(produits, 1, 4)}`);
console.log(`Stock final : ${produits[0].stock}`);
