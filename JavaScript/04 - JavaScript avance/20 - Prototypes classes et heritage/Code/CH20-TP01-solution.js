'use strict';
function Produit(nom,prix){
  if(typeof nom!=='string'||!nom.trim()||!Number.isFinite(prix)||prix<0)throw new RangeError('Produit invalide');
  this.nom=nom.trim();this.prix=prix;
}
Produit.prototype.description=function(){return `${this.nom} : ${this.prix.toFixed(2)} €`;};
module.exports={Produit};
if(require.main===module)console.log(new Produit('Stylo',2).description());
