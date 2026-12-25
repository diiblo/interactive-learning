const form=document.querySelector('#form');const liste=document.querySelector('#liste');const statut=document.querySelector('#statut');
async function appel(url,opts={}) {const r=await fetch(url,opts);if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.status===204?null:r.json();}
async function rafraichir() {const livres=await appel('/api/livres');liste.replaceChildren();
 for (const livre of livres) {const li=document.createElement('li');const nom=document.createElement('span');nom.textContent=`${livre.titre} — ${livre.auteur} `;
 const changer=document.createElement('button');changer.textContent='Terminer';changer.type='button';changer.addEventListener('click',async()=>{try{await appel(`/api/livres/${livre.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({statut:'termine'})});await rafraichir();}catch(e){statut.textContent=e.message;}});
 const supprimer=document.createElement('button');supprimer.type='button';supprimer.textContent='Supprimer';supprimer.addEventListener('click',async()=>{if(!confirm(`Supprimer ${livre.titre} ?`))return;try{await appel(`/api/livres/${livre.id}`,{method:'DELETE'});await rafraichir();}catch(e){statut.textContent=e.message;}});
 li.append(nom,changer,supprimer);liste.append(li);}statut.textContent=`${livres.length} livre(s)`;}
form.addEventListener('submit',async(e)=>{e.preventDefault();const titre=form.elements.titre.value.trim();const auteur=form.elements.auteur.value.trim();const annee=Number(form.elements.annee.value);
 if(!titre||!auteur||!Number.isInteger(annee)){statut.textContent='Saisie incorrecte';return;}
 try{await appel('/api/livres',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre,auteur,annee,statut:'a-lire'})});form.reset();await rafraichir();}catch(e){statut.textContent=e.message;}});
rafraichir().catch(e=>{statut.textContent=e.message;});
