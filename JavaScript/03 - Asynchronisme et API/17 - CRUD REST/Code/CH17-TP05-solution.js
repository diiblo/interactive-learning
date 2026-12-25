const base='http://127.0.0.1:5616/api/livres';
const r=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre:'Temporaire',auteur:'Ada',annee:2021,statut:'a-lire'})});
if(!r.ok)throw new Error(`HTTP ${r.status}`);const livre=await r.json();
const suppression=await fetch(`${base}/${livre.id}`,{method:'DELETE'});
if(suppression.status!==204)throw new Error('Suppression échouée');
const lecture=await fetch(`${base}/${livre.id}`);console.log({supprime:suppression.status,introuvable:lecture.status});
