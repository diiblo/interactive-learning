function prixApresRemise(prix, taux) {
  if (!Number.isFinite(prix) || prix < 0 || !Number.isFinite(taux) || taux < 0 || taux > 100) {
    return Promise.reject(new Error('Valeurs invalides'));
  }
  return Promise.resolve(Math.round(prix * (1 - taux / 100) * 100) / 100);
}
prixApresRemise(100, 20).then(console.log).catch(console.error);
module.exports = { prixApresRemise };
