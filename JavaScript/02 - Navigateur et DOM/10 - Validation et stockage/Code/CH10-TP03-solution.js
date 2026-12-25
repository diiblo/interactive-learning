const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
function controler() { champ.setCustomValidity(champ.value.trim().endsWith('@exemple.test') ? '' : 'Utilise une adresse @exemple.test'); }
champ.addEventListener('input', () => { champ.setCustomValidity(''); message.textContent = ''; });
form.addEventListener('submit', e => { e.preventDefault(); controler(); if (!champ.reportValidity())
    return; message.textContent = 'Adresse acceptée : ' + champ.value.trim(); });
