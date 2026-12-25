const produits = [
  { nom: 'Stylo', stock: 7 }, { nom: 'Cahier', stock: 0 }, { nom: 'Gomme', stock: 4 }
 ];
 const grille = document.querySelector('#catalogue');
 const resume = document.querySelector('#resume');
 function afficherProduits(liste) {
   grille.replaceChildren();
   if (liste.length === 0) {
     const vide = document.createElement('p');
     vide.textContent = 'Aucun produit';
     grille.append(vide);
     return;
   }
   for (const produit of liste) {
     const carte = document.createElement('article');
     carte.classList.add('carte');
     if (produit.stock === 0) carte.classList.add('important');
     const titre = document.createElement('h2');
     titre.textContent = produit.nom;
     const stock = document.createElement('p');
     stock.textContent = `En stock : ${produit.stock}`;
     carte.append(titre, stock);
     grille.append(carte);
   }
 }
 function mettreAJourResume(liste) {
   const ruptures = liste.filter((p) => p.stock === 0).length;
   resume.textContent = `${liste.length} produits, ${ruptures} rupture${ruptures > 1 ? 's' : ''}`;
 }
 afficherProduits(produits);
 mettreAJourResume(produits);
