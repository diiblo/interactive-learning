function fraisLivraison(montant, seuil = 60, frais = 4.5) {
  if (!Number.isFinite(montant) || montant < 0 || !Number.isFinite(seuil) || seuil < 0 || !Number.isFinite(frais) || frais < 0) {
    throw new RangeError("Paramètres de livraison invalides");
  }
  return montant >= seuil ? 0 : frais;
}
console.log(fraisLivraison(25));
console.log(fraisLivraison(60));
console.log(fraisLivraison(25, 20));
