export async function fetchAvecDelai(url, ms = 200) {
  const controleur = new AbortController();
  const timer = setTimeout(() => controleur.abort(), ms);
  try {
    const reponse = await fetch(url, { signal: controleur.signal });
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    return await reponse.json();
  } finally { clearTimeout(timer); }
}
try {
  await fetchAvecDelai('http://127.0.0.1:5616/api/slow?ms=500',30);
} catch (erreur) { console.log(erreur.name); }
