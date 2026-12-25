const base='http://127.0.0.1:5616/api/livres';
const c=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre:'État',auteur:'Ada',annee:2020,statut:'a-lire'})});
if(!c.ok)throw new Error(`HTTP ${c.status}`);const a=await c.json();
const r=await fetch(`${base}/${a.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({statut:'termine'})});
if(!r.ok)throw new Error(`HTTP ${r.status}`);const b=await r.json();
console.log({titre:b.titre,statut:b.statut});
