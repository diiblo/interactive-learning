'use strict';
function ajouter(lignes,item){return [...lignes,{...item}];}
function retirer(lignes,id){return lignes.filter(l=>l.id!==id);}
function changerQuantite(lignes,id,quantite){
  if(!Number.isInteger(quantite)||quantite<=0)throw new RangeError('Quantité invalide');
  return lignes.map(l=>l.id===id?{...l,quantite}:l);
}
module.exports={ajouter,retirer,changerQuantite};
if(require.main===module){const l=[{id:'a',quantite:1}];console.log(changerQuantite(l,'a',2),l);}
