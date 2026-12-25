const bouton = document.querySelector('#ajouter');
 const compteur = document.querySelector('#compteur');
 let compte = 0;
 bouton.addEventListener('click', () => {
   compte += 1;
   compteur.textContent = String(compte);
 });
