async function lireJSON(reponse) {
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}
const ok = {ok:true,status:200,json:async()=>({titre:'Livre A'})};
const non = {ok:false,status:404,json:async()=>({erreur:'absent'})};
await Promise.resolve();
console.log((await lireJSON(ok)).titre);
try { await lireJSON(non); } catch (erreur) { console.log(erreur.message); }

export {lireJSON};
