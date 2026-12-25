export function filtrerEtTrier(livres, terme='', ordre='titre') {
  const q=terme.trim().toLocaleLowerCase('fr');
  const valides=livres.filter(l=>l.titre.toLocaleLowerCase('fr').includes(q)||l.auteur.toLocaleLowerCase('fr').includes(q));
  return valides.toSorted((a,b)=>String(a[ordre]??'').localeCompare(String(b[ordre]??''),'fr'));
}
export function verifierFormulaire({titre,auteur,annee}) {
  if(typeof titre!=='string'||titre.trim().length<1||titre.trim().length>80)return 'Titre requis (80 caractères maximum)';
  if(typeof auteur!=='string'||auteur.trim().length<1||auteur.trim().length>80)return 'Auteur requis (80 caractères maximum)';
  if(!Number.isInteger(Number(annee))||Number(annee)<1450||Number(annee)>2100)return 'Année invalide';
  return null;
}
