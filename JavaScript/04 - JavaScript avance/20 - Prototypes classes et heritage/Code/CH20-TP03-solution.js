'use strict';
class Livre {
  constructor(titre,auteur){
    if(typeof titre!=='string'||!titre.trim()||typeof auteur!=='string'||!auteur.trim())throw new TypeError('Champs requis');
    this.titre=titre.trim();this.auteur=auteur.trim();
  }
  decrire(){return `${this.titre} — ${this.auteur}`;}
  get identite(){return `${this.titre} (${this.auteur})`;}
}
module.exports={Livre};
if(require.main===module)console.log(new Livre('Dune','Herbert').identite);
