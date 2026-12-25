'use strict';
function creerLimiteur(max){
  if(!Number.isInteger(max)||max<=0)throw new RangeError('Quota invalide');
  let utilises=0;
  return {
    executer(fn,...args){
      if(utilises>=max)throw new Error('Quota atteint');
      if(typeof fn!=='function')throw new TypeError('Callback requis');
      const resultat=fn(...args);
      utilises+=1;
      return resultat;
    },
    restant(){return max-utilises;},
    reinitialiser(){utilises=0;}
  };
}
module.exports={creerLimiteur};
if(require.main===module){const l=creerLimiteur(2);console.log(l.executer(x=>x*2,3),l.restant());}
