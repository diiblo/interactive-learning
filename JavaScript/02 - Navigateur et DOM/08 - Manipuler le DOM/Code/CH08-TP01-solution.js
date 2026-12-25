const titre = document.getElementById('titre');
 if (!titre) throw new Error('Élément #titre introuvable');
 titre.textContent = 'Mon catalogue JavaScript';
 console.log('Titre :', titre.textContent);
