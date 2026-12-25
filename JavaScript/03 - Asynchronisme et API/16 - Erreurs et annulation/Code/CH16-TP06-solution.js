const chargerBtn=document.querySelector('#action');const annulerBtn=document.querySelector('#annuler');
const statut=document.querySelector('#statut');const liste=document.querySelector('#liste');
let controleur;
async function charger() {
  controleur?.abort(); const courant = new AbortController(); controleur=courant;
  chargerBtn.disabled=true;annulerBtn.disabled=false;statut.textContent='Chargement…';
  try { const reponse=await fetch('/api/livres?delay=350',{signal:courant.signal});
    if(!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const livres=await reponse.json(); if(courant!==controleur)return;
    liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));
    statut.textContent=`${livres.length} livres chargés`;
  } catch(e) {if(courant===controleur) statut.textContent=e.name==='AbortError'?'Chargement annulé':`Erreur : ${e.message}`;}
  finally {if(courant===controleur){chargerBtn.disabled=false;annulerBtn.disabled=true;}}
}
chargerBtn.addEventListener('click',charger);annulerBtn.addEventListener('click',()=>controleur?.abort());charger();
