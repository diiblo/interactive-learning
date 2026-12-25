function calculerTTC(prixHT, taux = 0.2) {
  if (!Number.isFinite(prixHT) || prixHT < 0) throw new RangeError("Prix invalide");
  return prixHT * (1 + taux);
}
console.log(`Total : ${calculerTTC(50).toFixed(2)} €`);
console.log(`Autre taux : ${calculerTTC(50, 0.1).toFixed(2)} €`);
