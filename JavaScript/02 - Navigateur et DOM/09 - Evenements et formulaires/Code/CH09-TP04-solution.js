const liste = document.querySelector('#liste');
 liste.addEventListener('click', (event) => {
   const bouton = event.target.closest('button[data-action="retirer"]');
   if (!bouton || !liste.contains(bouton)) return;
   bouton.closest('li')?.remove();
 });
