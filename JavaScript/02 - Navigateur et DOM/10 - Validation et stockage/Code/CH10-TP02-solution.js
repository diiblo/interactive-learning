const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); const texte = champ.value.trim(); const n = Number(texte); message.textContent = texte !== '' && Number.isInteger(n) && n >= 1 && n <= 100 ? `Quantité acceptée : ${n}` : 'Entier attendu entre 1 et 100.'; });
