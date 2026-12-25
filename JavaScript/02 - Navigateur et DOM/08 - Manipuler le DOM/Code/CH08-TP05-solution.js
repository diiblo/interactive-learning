const fiche = document.querySelector('#fiche');
 const visuel = document.querySelector('#visuel');
 const legende = document.querySelector('#legende');
 visuel.setAttribute('alt', 'Illustration d’un cahier à spirales');
 fiche.dataset.id = '42';
 legende.textContent = 'Cahier à spirales — Référence 42';
