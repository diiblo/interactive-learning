const prixTexte = "12.50";
const quantiteTexte = "3";
console.log("Sans conversion :", prixTexte + quantiteTexte);
const prix = Number(prixTexte);
const quantite = Number(quantiteTexte);
const total = prix * quantite;
console.log(`Total : ${total.toFixed(2)} €`);
