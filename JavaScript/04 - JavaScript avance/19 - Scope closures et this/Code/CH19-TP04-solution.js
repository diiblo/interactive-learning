'use strict';
function creerCarte(nom,role){
  return {
    nom, role,
    presentation(){return `${this.nom} — ${this.role}`;},
    obtenirPresentation(){return this.presentation.bind(this);}
  };
}
module.exports={creerCarte};
if(require.main===module){const c=creerCarte('Lina','dev');console.log(c.presentation(),c.obtenirPresentation()());}
