async function rechercherLivres(terme) {
  const url = new URL('http://127.0.0.1:5605/api/livres');
  url.searchParams.set('q', String(terme));
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format inattendu');
  return livres;
}
if (require.main === module) rechercherLivres('java').then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { rechercherLivres };
