const r=await fetch('http://127.0.0.1:5616/api/livres',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre:'Les modules',auteur:'Équipe JS',annee:2023,statut:'a-lire'})});
if(r.status!==201)throw new Error(`Création refusée : ${r.status}`);
console.log((await r.json()).id);
