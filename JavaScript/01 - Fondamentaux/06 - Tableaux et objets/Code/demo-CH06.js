const catalogue = [{ id: 1, nom: "Carnet", stock: 4 }];
function vendre(id, quantite) {
  for (const produit of catalogue) {
    if (produit.id === id && Number.isInteger(quantite) && quantite > 0 && produit.stock >= quantite) {
      produit.stock -= quantite;
      return true;
    }
  }
  return false;
}
console.log(vendre(1, 2));
console.log(vendre(1, 4));
console.log(catalogue[0].stock);
