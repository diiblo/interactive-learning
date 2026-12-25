const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function simulerLivraison(produit, delai = 10) {
  if (typeof produit !== 'string' || !produit.trim() || !Number.isFinite(delai) || delai < 0) {
    throw new Error('Arguments invalides');
  }
  await attendre(delai);
  return { produit: produit.trim(), etat: 'livré' };
}
simulerLivraison('Livre', 10).then(console.log).catch(console.error);
module.exports = { simulerLivraison };
