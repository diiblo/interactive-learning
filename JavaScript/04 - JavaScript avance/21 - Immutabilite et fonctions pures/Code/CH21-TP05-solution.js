'use strict';
function classement(notes){
  return [...notes].sort((a,b)=>b.score-a.score||a.nom.localeCompare(b.nom,'fr'));
}
module.exports={classement};
if(require.main===module)console.log(classement([{nom:'Ana',score:5},{nom:'Zoé',score:8}]));
