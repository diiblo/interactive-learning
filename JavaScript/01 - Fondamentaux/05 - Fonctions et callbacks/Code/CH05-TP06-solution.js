function calculerSousTotal(prix, quantite) {
  if (!Number.isFinite(prix) || prix < 0 || !Number.isInteger(quantite) || quantite <= 0) {
    throw new RangeError("Prix ou quantité invalide");
  }
  return prix * quantite;
}
function appliquerRemise(montant, taux) {
  if (!Number.isFinite(montant) || montant < 0 || !Number.isFinite(taux) || taux < 0 || taux > 1) {
    throw new RangeError("Montant ou taux de remise invalide");
  }
  return montant * (1 - taux);
}
function calculerTTC(montantHT, tauxTVA = 0.2) {
  if (!Number.isFinite(montantHT) || montantHT < 0 || !Number.isFinite(tauxTVA) || tauxTVA < 0 || tauxTVA > 1) {
    throw new RangeError("HT ou TVA invalide");
  }
  return montantHT * (1 + tauxTVA);
}
function totalDevis(prix, quantite, tauxRemise) {
  const sousTotal = calculerSousTotal(prix, quantite);
  const montantRemise = appliquerRemise(sousTotal, tauxRemise);
  return calculerTTC(montantRemise);
}
console.log(`Total TTC : ${totalDevis(35, 3, 0.1).toFixed(2)} €`);
