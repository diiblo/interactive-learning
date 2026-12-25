async function lireLivre(id) {
  const reponse = await fetch(`http://127.0.0.1:5605/api/livres/${encodeURIComponent(id)}`);
  if (reponse.status === 404) throw new Error('Livre introuvable');
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}
if (require.main === module) lireLivre(999).then(console.log).catch((e) => console.log(e.message));
module.exports = { lireLivre };
