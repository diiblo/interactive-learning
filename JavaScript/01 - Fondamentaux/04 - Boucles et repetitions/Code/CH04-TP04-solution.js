const objectif = 500;
const versement = 75;
let epargne = 0;
let mois = 0;
if (!Number.isFinite(versement) || versement <= 0 || !Number.isFinite(objectif) || objectif < 0) {
  console.log("Paramètres invalides");
} else {
  while (epargne < objectif) {
    epargne += versement;
    mois++;
  }
  console.log(`Objectif atteint en ${mois} mois : ${epargne} €`);
}
