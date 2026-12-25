const prixTexte = "25";
const quantiteTexte = "4";
const codePromo = "BIENVENUE";
const prix = Number(prixTexte);
const quantite = Number(quantiteTexte);
if (
  prixTexte.trim() === "" || quantiteTexte.trim() === "" ||
  !Number.isFinite(prix) || !Number.isFinite(quantite) ||
  prix < 0 || !Number.isInteger(quantite) || quantite <= 0
) {
  console.log("Saisie invalide");
} else {
  const sousTotal = prix * quantite;
  const remise = (codePromo === "BIENVENUE" && sousTotal >= 80) ? sousTotal * 0.1 : 0;
  const totalHT = sousTotal - remise;
  const tva = totalHT * 0.2;
  const totalTTC = totalHT + tva;
  const livraison = totalTTC >= 100 ? "Livraison offerte" : "Livraison : 5 €";
  console.log(`Sous-total : ${sousTotal.toFixed(2)} €`);
  console.log(`Remise : ${remise.toFixed(2)} €`);
  console.log(`Total HT : ${totalHT.toFixed(2)} €`);
  console.log(`TVA : ${tva.toFixed(2)} €`);
  console.log(`TTC : ${totalTTC.toFixed(2)} €`);
  console.log(livraison);
}
