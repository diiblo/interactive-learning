const alerte = document.querySelector('#alerte');
 const statut = document.querySelector('#statut');
 alerte.classList.remove('masque');
 alerte.classList.add('important');
 statut.textContent = alerte.classList.contains('important') ? 'Alerte active' : 'Alerte inactive';
