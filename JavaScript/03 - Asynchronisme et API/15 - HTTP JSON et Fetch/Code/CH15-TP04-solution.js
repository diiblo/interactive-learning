async function chargerRessource(chemin) {
  const autorises = ['/api/message', '/api/livres'];
  if (!autorises.includes(chemin)) throw new Error('Route interdite');
  const reponse = await fetch(`http://127.0.0.1:5605${chemin}`);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const type = reponse.headers.get('content-type') ?? '';
  if (type.includes('application/json')) return reponse.json();
  if (type.startsWith('text/plain')) return reponse.text();
  throw new Error('Format non pris en charge');
}
if (require.main === module) Promise.all([chargerRessource('/api/message'), chargerRessource('/api/livres')]).then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { chargerRessource };
