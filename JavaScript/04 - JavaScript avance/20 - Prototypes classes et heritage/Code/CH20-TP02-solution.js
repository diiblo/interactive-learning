'use strict';
const personnePrototype={saluer(){return `Bonjour ${this.nom}`;}};
function creerEmploye(nom){
  const employe=Object.create(personnePrototype);
  employe.nom=nom;
  return employe;
}
module.exports={personnePrototype,creerEmploye};
if(require.main===module)console.log(creerEmploye('Zoé').saluer());
