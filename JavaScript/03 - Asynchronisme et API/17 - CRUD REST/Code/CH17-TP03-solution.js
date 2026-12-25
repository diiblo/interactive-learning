const base='http://127.0.0.1:5616/api/livres';
const options=(method,payload)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
const c=await fetch(base,options('POST',{titre:'Brouillon',auteur:'Ada',annee:2022,statut:'a-lire'}));
if(c.status!==201)throw new Error('POST refusé');const livre=await c.json();
const r=await fetch(`${base}/${livre.id}`,options('PUT',{titre:'Livre corrigé',auteur:'Ada',annee:2024,statut:'termine'}));
if(!r.ok)throw new Error(`HTTP ${r.status}`);console.log((await r.json()).titre);
