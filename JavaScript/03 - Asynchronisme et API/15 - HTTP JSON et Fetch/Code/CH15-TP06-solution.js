const form = document.querySelector('#recherche');
const champ = document.querySelector('#terme');
const liste = document.querySelector('#livres');
const statut = document.querySelector('#statut');

async function afficherLivres(terme = '') {
  statut.textContent = 'Chargement…';
  liste.replaceChildren();
  try {
    const url = new URL('/api/livres', window.location.origin);
    url.searchParams.set('q', terme);
    const reponse = await fetch(url);
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const livres = await reponse.json();
    if (!Array.isArray(livres)) throw new Error('Format inattendu');
    for (const livre of livres) {
      if (typeof livre.titre !== 'string') throw new Error('Donnée incorrecte');
      const li = document.createElement('li');
      li.textContent = livre.titre;
      liste.append(li);
    }
    statut.textContent = `${livres.length} livre(s)`;
  } catch (erreur) {
    statut.textContent = `Lecture impossible : ${erreur.message}`;
  }
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  afficherLivres(champ.value.trim());
});
afficherLivres();
