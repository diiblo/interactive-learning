'use strict';
class Utilisateur {
  constructor(nom){
    if(typeof nom!=='string'||!nom.trim())throw new TypeError('Nom requis');
    this.nom=nom.trim();
  }
  decrire(){return this.nom;}
}
class Administrateur extends Utilisateur {
  constructor(nom,domaine){
    super(nom);
    if(typeof domaine!=='string'||!domaine.trim())throw new TypeError('Domaine requis');
    this.domaine=domaine.trim();
  }
  decrire(){return `${super.decrire()} [admin : ${this.domaine}]`;}
}
module.exports={Utilisateur,Administrateur};
if(require.main===module)console.log(new Administrateur('Sam','audit').decrire());
