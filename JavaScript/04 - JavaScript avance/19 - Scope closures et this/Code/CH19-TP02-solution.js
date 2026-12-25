'use strict';
function creerCompteur(depart = 0, pas = 1) {
  if (!Number.isFinite(depart) || !Number.isFinite(pas) || pas <= 0) {
    throw new RangeError('Paramètres numériques invalides');
  }
  let courant = depart;
  return {
    incrementer() { courant += pas; return courant; },
    decrementer() { courant -= pas; return courant; },
    valeur() { return courant; },
    reinitialiser() { courant = depart; return courant; },
  };
}
module.exports={creerCompteur};
if(require.main===module){const c=creerCompteur(10,2);console.log(c.incrementer(),c.decrementer(),c.valeur());}
