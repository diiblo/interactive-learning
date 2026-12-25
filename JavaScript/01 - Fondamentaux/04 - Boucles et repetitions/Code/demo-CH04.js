const objectif = 200;
const versement = 65;
let somme = 0;
let mois = 0;
while (somme < objectif) {
  somme += versement;
  mois++;
  console.log(`Mois ${mois} : ${somme} €`);
}
console.log(`Objectif atteint : ${mois} mois`);
