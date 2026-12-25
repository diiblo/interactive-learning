import { incrementer, lire } from './CH11-TP03-compteur.mjs';
const bouton = document.querySelector('#theme');
const message = document.querySelector('#message');
message.textContent = 'Compteur : ' + lire();
bouton.addEventListener('click', () => { message.textContent = 'Compteur : ' + incrementer(); });
