import {lireLivres} from './lib/booksApi.js';
const statut=document.querySelector('#statut');const liste=document.querySelector('#liste');
async function charger(){statut.textContent='Chargement…';try {const livres=await lireLivres();liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));statut.textContent=`${livres.length} livres chargés`;}catch(e){statut.textContent=e.message;}}
charger();
