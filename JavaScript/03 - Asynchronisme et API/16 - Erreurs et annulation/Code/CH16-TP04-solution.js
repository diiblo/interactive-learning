const champ = document.querySelector('#terme');
const statut = document.querySelector('#statut');
const liste = document.querySelector('#liste');
let controleur;
async function rechercher() {
  controleur?.abort();
  const courant = new AbortController(); controleur = courant;
  const url = new URL('/api/livres', location.origin); url.searchParams.set('q',champ.value.trim());
  url.searchParams.set('delay', champ.value.length === 1 ? '350' : '20');
  statut.textContent='Recherche…';
  try {
    const r=await fetch(url,{signal:courant.signal});
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const livres=await r.json();
    if (courant!==controleur) return;
    liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));
    statut.textContent=`${livres.length} résultat(s)`;
  } catch(e) { if (e.name !== 'AbortError' && courant===controleur) statut.textContent=`Erreur : ${e.message}`; }
}
champ.addEventListener('input',rechercher); rechercher();
