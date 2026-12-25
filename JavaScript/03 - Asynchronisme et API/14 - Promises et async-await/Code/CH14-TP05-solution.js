async function totalPanier(ids, lirePrix) {
  if (!Array.isArray(ids) || typeof lirePrix !== 'function') throw new Error('Arguments invalides');
  const prix = await Promise.all(ids.map((id) => lirePrix(id)));
  if (!prix.every((p) => Number.isFinite(p) && p >= 0)) throw new Error('Prix invalide');
  return Math.round(prix.reduce((a, b) => a + b, 0) * 100) / 100;
}
const lirePrix = async (id) => ({ 1: 5, 2: 7 })[id];
totalPanier([1, 2], lirePrix).then(console.log).catch(console.error);
module.exports = { totalPanier };
