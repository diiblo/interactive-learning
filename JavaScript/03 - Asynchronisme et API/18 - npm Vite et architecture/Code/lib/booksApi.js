const BASE = 'http://127.0.0.1:5616';
export async function lireLivres(){
  const r = await fetch(`${BASE}/api/livres`);
  if(!r.ok) throw new Error(`HTTP ${r.status}`);
  const data=await r.json();
  if(!Array.isArray(data))throw new Error('Format de catalogue inattendu');
  return data;
}
