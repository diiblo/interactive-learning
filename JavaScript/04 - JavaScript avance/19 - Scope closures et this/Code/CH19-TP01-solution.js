'use strict';
function creerEtiquette(prefixe) {
  return function (nom) {
    return `${prefixe} : ${String(nom)}`;
  };
}
module.exports = {creerEtiquette};
if (require.main === module) {
  const dev = creerEtiquette('DEV');
  const qa = creerEtiquette('QA');
  console.log(dev('Mina')); // DEV : Mina
  console.log(qa('Mina')); // QA : Mina
}
