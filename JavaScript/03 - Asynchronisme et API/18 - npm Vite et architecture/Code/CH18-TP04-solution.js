const adresse = import.meta.env?.VITE_API_URL || 'http://127.0.0.1:5616';
const url = new URL('/api/livres', adresse);
const reponse=await fetch(url);
if(!reponse.ok)throw new Error(`HTTP ${reponse.status}`);
console.log((await reponse.json()).length);
