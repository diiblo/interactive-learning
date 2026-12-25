import saluer from './CH11-TP02-salut.mjs';
const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(); message.textContent = nom ? saluer(nom) : 'Prénom obligatoire.'; });
