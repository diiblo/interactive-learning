export function ajouterProduit(produits, nom, stock) { return [...produits, { id: Math.max(0, ...produits.map(p => p.id)) + 1, nom, stock }]; }
export function produitsDisponibles(produits) { return produits.filter(p => p.stock > 0); }
