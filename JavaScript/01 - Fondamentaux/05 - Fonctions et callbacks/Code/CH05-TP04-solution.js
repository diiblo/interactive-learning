const tauxTVA = 0.2;
function montantTTC(montantHT) {
  const taxe = montantHT * tauxTVA;
  return montantHT + taxe;
}
console.log(montantTTC(100));
