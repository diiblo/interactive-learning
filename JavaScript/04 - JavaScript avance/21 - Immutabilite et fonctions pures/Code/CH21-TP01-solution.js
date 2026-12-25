'use strict';
function renommerProduit(produit,nom){
  return {...produit,nom};
}
module.exports={renommerProduit};
if(require.main===module)console.log(renommerProduit({id:1,nom:'A'},'B'));
