const produits = [
  { id: 1, nom: "Clavier" },
  { id: 2, nom: "Souris" },
  { id: 3, nom: "Écran" }
];
const idRecherche = 2;
let trouve = null;
for (const produit of produits) {
  if (produit.id === idRecherche) {
    trouve = produit;
    break;
  }
}
console.log(trouve === null ? "Produit introuvable" : `Produit : ${trouve.nom}`);
