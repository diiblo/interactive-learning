import {lireLivres} from './lib/booksApi.js';
const liste=document.querySelector('#liste');const statut=document.querySelector('#statut');
try{const livres=await lireLivres();liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));statut.textContent=`${livres.length} livres`;}
catch(e){statut.textContent=`Erreur : ${e.message}`;}
