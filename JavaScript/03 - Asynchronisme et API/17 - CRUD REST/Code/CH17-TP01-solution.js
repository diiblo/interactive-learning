const base='http://127.0.0.1:5616/api/livres';
async function json(url,options) {const r=await fetch(url,options);if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.json();}
const livres=await json(base);const detail=await json(`${base}/${encodeURIComponent(livres[0].id)}`);
console.log({total:livres.length,titre:detail.titre});
