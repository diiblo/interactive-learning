'use strict';
function appliquerAction(stock,action){
  if(!Array.isArray(stock)||!action||typeof action!=='object')throw new TypeError('État ou action invalide');
  const {type,id,quantite}=action;
  if(typeof id!=='string'||!id.trim()||!Number.isInteger(quantite)||(type==='corriger'?quantite<0:quantite<=0))throw new RangeError('Quantité ou id invalide');
  if(!['ajouter','vendre','corriger'].includes(type))throw new Error('Action inconnue');
  const existant=stock.find(p=>p.id===id);
  if(type==='ajouter'){
    if(existant)return stock.map(p=>p.id===id?{...p,quantite:p.quantite+quantite}:p);
    if(typeof action.nom!=='string'||!action.nom.trim())throw new TypeError('Nom requis');
    return [...stock,{id,nom:action.nom.trim(),quantite}];
  }
  if(!existant)throw new Error('Produit introuvable');
  if(type==='vendre'&&quantite>existant.quantite)throw new RangeError('Stock insuffisant');
  return stock.map(p=>p.id===id?{...p,quantite:type==='vendre'?p.quantite-quantite:quantite}:p);
}
module.exports={appliquerAction};
if(require.main===module){const a=[{id:'a',nom:'Stylo',quantite:2}];console.log(appliquerAction(a,{type:'vendre',id:'a',quantite:1}),a);}
