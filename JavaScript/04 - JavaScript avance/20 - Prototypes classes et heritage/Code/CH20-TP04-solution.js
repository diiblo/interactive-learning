'use strict';
class Compte {
  #solde;
  constructor(soldeInitial=0){
    if(!Number.isFinite(soldeInitial)||soldeInitial<0)throw new RangeError('Solde initial invalide');
    this.#solde=soldeInitial;
  }
  crediter(montant){this.#verifierMontant(montant);this.#solde+=montant;return this.#solde;}
  debiter(montant){
    this.#verifierMontant(montant);
    if(montant>this.#solde)throw new RangeError('Solde insuffisant');
    this.#solde-=montant;return this.#solde;
  }
  #verifierMontant(m){if(!Number.isFinite(m)||m<=0)throw new RangeError('Montant invalide');}
  get solde(){return this.#solde;}
}
module.exports={Compte};
if(require.main===module){const c=new Compte(20);c.debiter(5);console.log(c.solde);}
