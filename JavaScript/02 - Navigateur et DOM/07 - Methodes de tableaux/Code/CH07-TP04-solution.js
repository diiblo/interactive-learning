const panier = [
  { nom: 'Stylo', prix: 2, quantite: 3 },
  { nom: 'Cahier', prix: 5, quantite: 1 },
  { nom: 'Classeur', prix: 10, quantite: 1 }
 ];
 function totalPanier(lignes) {
   return lignes.reduce((total, ligne) => total + ligne.prix * ligne.quantite, 0);
 }
 console.log('Panier :', totalPanier(panier));
 console.log('Panier vide :', totalPanier([]));
