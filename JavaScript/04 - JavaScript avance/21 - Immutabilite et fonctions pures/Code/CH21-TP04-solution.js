'use strict';
function totalPayeCentimes(commandes){
  return commandes
    .filter(c=>c.statut==='payee')
    .reduce((total,c)=>{
      if(!Number.isSafeInteger(c.montantCentimes)||c.montantCentimes<0)throw new RangeError('Montant invalide');
      return total+c.montantCentimes;
    },0);
}
module.exports={totalPayeCentimes};
if(require.main===module)console.log(totalPayeCentimes([{statut:'payee',montantCentimes:500}]));
