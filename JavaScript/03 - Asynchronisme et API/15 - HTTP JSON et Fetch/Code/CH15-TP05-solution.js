async function envoyerBrouillon(titre) {
  if (typeof titre !== 'string' || !titre.trim()) throw new Error('Titre obligatoire');
  const reponse = await fetch('http://127.0.0.1:5605/api/echo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titre: titre.trim() }),
  });
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}
if (require.main === module) envoyerBrouillon('Projet').then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { envoyerBrouillon };
