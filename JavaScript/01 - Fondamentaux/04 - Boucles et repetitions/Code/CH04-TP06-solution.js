const nombreCommandes = 30;
const prixArticle = 12;
let articlesVendus = 0;
let remisesAppliquees = 0;
let recette = 0;
for (let numero = 1; numero <= nombreCommandes; numero++) {
  const quantite = numero % 4 + 1;
  const sousTotal = quantite * prixArticle;
  const avecRemise = numero % 5 === 0;
  const montantFinal = avecRemise ? sousTotal * 0.9 : sousTotal;
  articlesVendus += quantite;
  if (avecRemise) remisesAppliquees++;
  recette += montantFinal;
}
console.log(`Commandes : ${nombreCommandes}`);
console.log(`Articles vendus : ${articlesVendus}`);
console.log(`Remises appliquées : ${remisesAppliquees}`);
console.log(`Recette : ${recette.toFixed(2)} €`);
