async function bilanChargements(operations) {
  if (!Array.isArray(operations)) throw new Error('Liste attendue');
  const resultats = await Promise.allSettled(operations);
  const valides = resultats.filter((x) => x.status === 'fulfilled');
  return {
    succes: valides.length,
    echecs: resultats.length - valides.length,
    valeurs: valides.map((x) => x.value),
  };
}
bilanChargements([Promise.resolve('A'), Promise.reject(new Error('B')), Promise.resolve('C')]).then(console.log);
module.exports = { bilanChargements };
