function compterJusqua(max, delai = 5) {
  if (!Number.isInteger(max) || max < 1) return Promise.reject(new Error('max invalide'));
  return new Promise((resolve) => {
    const valeurs = [];
    const id = setInterval(() => {
      valeurs.push(valeurs.length + 1);
      if (valeurs.length === max) {
        clearInterval(id);
        resolve(valeurs);
      }
    }, delai);
  });
}
compterJusqua(3).then(console.log);
module.exports = { compterJusqua };
