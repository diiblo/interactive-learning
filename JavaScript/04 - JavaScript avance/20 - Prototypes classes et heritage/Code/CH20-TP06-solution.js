'use strict';
class Panier {
  #lignes=[];
  ajouter(id,prixCentimes,quantite=1){
    if(typeof id!=='string'||!id.trim()||!Number.isInteger(prixCentimes)||prixCentimes<0||!Number.isInteger(quantite)||quantite<=0)throw new RangeError('Ligne invalide');
    const ligne=this.#lignes.find(x=>x.id===id);
    if(ligne){
      if(ligne.prixCentimes!==prixCentimes)throw new Error('Prix différent pour cette référence');
      ligne.quantite+=quantite;
    }else this.#lignes.push({id,prixCentimes,quantite});
  }
  retirer(id){this.#lignes=this.#lignes.filter(x=>x.id!==id);}
  get lignes(){return this.#lignes.map(x=>({...x}));}
  get totalCentimes(){return this.#lignes.reduce((total,x)=>total+x.prixCentimes*x.quantite,0);}
}
module.exports={Panier};
if(require.main===module){const p=new Panier();p.ajouter('a',250,2);console.log(p.totalCentimes);}
