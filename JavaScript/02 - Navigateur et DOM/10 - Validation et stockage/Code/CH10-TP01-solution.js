const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(); message.textContent = nom.length >= 3 && nom.length <= 20 ? `Pseudo accepté : ${nom}` : 'Pseudo attendu : 3 à 20 caractères.'; });
