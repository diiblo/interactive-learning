'use strict';
function calculerMontant(prix,quantite){
  if(!Number.isFinite(prix)||!Number.isInteger(quantite)||prix<0||quantite<0) throw new RangeError('Données invalides');
  return Number((prix*quantite*(1+this.tva)).toFixed(2));
}
function comparaisonTaxe(prix,quantite){
  const contexte={tva:0.2};
  return {
    call:calculerMontant.call(contexte,prix,quantite),
    apply:calculerMontant.apply(contexte,[prix,quantite]),
    bind:calculerMontant.bind(contexte)(prix,quantite),
  };
}
module.exports={calculerMontant,comparaisonTaxe};
if(require.main===module)console.log(comparaisonTaxe(10,2));
