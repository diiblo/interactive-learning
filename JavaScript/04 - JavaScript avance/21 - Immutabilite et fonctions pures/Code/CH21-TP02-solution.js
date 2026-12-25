'use strict';
function changerVille(client,ville){
  return {...client,adresse:{...client.adresse,ville}};
}
module.exports={changerVille};
if(require.main===module)console.log(changerVille({nom:'A',adresse:{ville:'Lyon',cp:'69000'}},'Paris'));
