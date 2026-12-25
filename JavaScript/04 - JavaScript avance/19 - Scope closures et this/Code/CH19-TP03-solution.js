'use strict';
function fabriquerActions(titres) {
  const actions=[];
  for(let index=0; index<titres.length; index+=1){
    actions.push(()=>({index,titre:titres[index]}));
  }
  return actions;
}
module.exports={fabriquerActions};
if(require.main===module) console.log(fabriquerActions(['A','B']).map(f=>f()));
