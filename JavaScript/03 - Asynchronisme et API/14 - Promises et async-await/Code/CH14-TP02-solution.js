function chargerCategorie(code) {
  if (typeof code !== 'string' || !code.trim()) return Promise.reject(new Error('Code absent'));
  return Promise.resolve({ nom: code.trim().toUpperCase() });
}
const secours = chargerCategorie('')
  .catch(() => ({ nom: 'Non classée' }));
secours.then(console.log);
module.exports = { chargerCategorie };
