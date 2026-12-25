'use strict';
const personnePrototype={saluer(){return `Bonjour ${this.nom}`;}};
function creerEmploye(nom){
  // TODO : Object.create et propriété nom.
}
module.exports={personnePrototype,creerEmploye};
