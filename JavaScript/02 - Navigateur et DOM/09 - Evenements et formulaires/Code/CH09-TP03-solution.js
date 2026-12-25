const formulaire = document.querySelector('#formulaire');
 const titre = document.querySelector('#titre');
 const message = document.querySelector('#message');
 formulaire.addEventListener('submit', (event) => {
   event.preventDefault();
   const valeur = titre.value.trim();
   if (!valeur) {
     message.textContent = 'Titre requis';
     return;
   }
   message.textContent = `Créé : ${valeur}`;
   titre.value = '';
 });
