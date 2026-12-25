const produits = [{ nom: 'Classeur', prix: 10, stock: 3 }, { nom: 'Stylo', prix: 2, stock: 8 }, { nom: 'Cahier', prix: 5, stock: 0 }];
const actifs = produits.filter((p) => p.stock > 0);
const libelles = actifs.map((p) => `${p.nom} : ${p.stock}`);
const valeur = produits.reduce((s, p) => s + p.prix * p.stock, 0);
const ordonnes = [...produits].sort((a,b) => a.nom.localeCompare(b.nom, 'fr'));
console.log('Actifs :', libelles);
console.log('Valeur :', valeur);
console.log('Ordre trié :', ordonnes.map((p) => p.nom));
console.log('Ordre initial :', produits.map((p) => p.nom));
