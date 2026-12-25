function prixApresRemise(prix, taux) {
  if (!Number.isFinite(prix) || prix < 0 || !Number.isFinite(taux) || taux < 0 || taux > 1) {
    throw new RangeError("Prix ou taux invalide");
  }
  return prix * (1 - taux);
}
console.log(prixApresRemise(80, 0.25));
console.log(prixApresRemise(100, 0));
