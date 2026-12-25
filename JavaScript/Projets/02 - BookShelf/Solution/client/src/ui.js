export function bouton(texte,action){const b=document.createElement('button');b.type='button';b.textContent=texte;b.addEventListener('click',action);return b;}
export function afficherLivres(conteneur,livres,{onModifier,onTerminer,onSupprimer}){
  conteneur.replaceChildren();
  for (const livre of livres) {
    const li=document.createElement('li');
    const titre=document.createElement('strong');titre.textContent=livre.titre;
    const info=document.createElement('span');info.textContent=` — ${livre.auteur} (${livre.annee}) · ${livre.statut} `;
    const actions=document.createElement('div');actions.className='actions';
    actions.append(bouton('Modifier',()=>onModifier(livre)),bouton('Terminer',()=>onTerminer(livre)),bouton('Supprimer',()=>onSupprimer(livre)));
    li.append(titre,info,actions);conteneur.append(li);
  }
}
