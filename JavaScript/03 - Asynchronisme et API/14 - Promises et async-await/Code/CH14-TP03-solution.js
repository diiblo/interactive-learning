function facture(prixHT, taux) {
  if (!Number.isFinite(prixHT) || prixHT < 0 || !Number.isFinite(taux) || taux < 0) {
    return Promise.reject(new Error('Montants invalides'));
  }
  return Promise.resolve(prixHT)
    .then((prix) => prix * (1 + taux / 100))
    .then((ttc) => ttc + 3)
    .then((total) => Math.round(total * 100) / 100);
}
facture(10, 20).then(console.log).catch(console.error);
module.exports = { facture };
