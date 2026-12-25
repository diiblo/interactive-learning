const base=import.meta.env.VITE_API_URL||'http://127.0.0.1:5616';
const ROOT=new URL('/api/livres',base).toString();
export async function requete(route='',options={}){
  let response;
  try {response=await fetch(`${ROOT}${route}`,options);}
  catch(e) {if(e.name==='AbortError')throw e;throw new Error('Serveur inaccessible : vérifier le lancement de l’API');}
  if(!response.ok) {
    const erreur=await response.json().catch(()=>({erreur:`HTTP ${response.status}`}));
    throw new Error(erreur.erreur||`HTTP ${response.status}`);
  }
  return response.status===204 ? null : response.json();
}
export const lister=({signal}={})=>requete('',{signal});
export const creer=(livre)=>requete('',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(livre)});
export const mettreAJour=(id,livre)=>requete(`/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(livre)});
export const modifierStatut=(id,statut)=>requete(`/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({statut})});
export const supprimer=(id)=>requete(`/${id}`,{method:'DELETE'});
