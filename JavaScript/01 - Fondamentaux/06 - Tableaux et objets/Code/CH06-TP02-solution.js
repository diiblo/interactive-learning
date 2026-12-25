const prix = [12.5, 8, 4.5];
let somme = 0;
for (const prixUnitaire of prix) {
  somme += prixUnitaire;
}
if (prix.length === 0) {
  console.log("Aucun prix");
} else {
  console.log(`Somme : ${somme.toFixed(2)} €`);
  console.log(`Moyenne : ${(somme / prix.length).toFixed(2)} €`);
}
