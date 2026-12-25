const BASE = 'http://127.0.0.1:5605';
async function lireLivres() {
  const reponse = await fetch(`${BASE}/api/livres`);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format inattendu');
  return livres;
}
if (require.main === module) lireLivres().then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { lireLivres };
