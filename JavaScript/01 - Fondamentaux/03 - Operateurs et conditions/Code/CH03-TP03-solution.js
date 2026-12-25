const age = 20;
const possedeBillet = true;
const estSuspendu = false;
const estEtudiant = false;
const peutEntrer = (age >= 18) && possedeBillet && !estSuspendu;
const aReduction = (age < 26) || estEtudiant;
console.log("Entrée autorisée :", peutEntrer);
console.log("Tarif réduit :", aReduction);
