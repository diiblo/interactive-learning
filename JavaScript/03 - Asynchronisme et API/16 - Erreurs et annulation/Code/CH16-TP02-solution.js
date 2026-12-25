const bouton = document.querySelector('#action');
const statut = document.querySelector('#statut');
const liste = document.querySelector('#liste');
async function charger() {
  bouton.disabled = true; statut.textContent = 'Chargement…'; liste.replaceChildren();
  try {
    const reponse = await fetch('/api/livres');
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const livres = await reponse.json();
    for (const livre of livres) { const li=document.createElement('li'); li.textContent=livre.titre; liste.append(li); }
    statut.textContent = `${livres.length} livre(s) affiché(s)`;
  } catch (erreur) { statut.textContent = `Erreur : ${erreur.message}`; }
  finally { bouton.disabled = false; }
}
bouton.addEventListener('click',charger); charger();
