const racine=document.querySelector('#app');
if(!racine)throw new Error('Élément #app introuvable');
const titre=document.createElement('h1');titre.textContent='Mon atelier Vite';
const info=document.createElement('p');info.textContent='JavaScript pur, modules et rechargement rapide.';
racine.replaceChildren(titre,info);
