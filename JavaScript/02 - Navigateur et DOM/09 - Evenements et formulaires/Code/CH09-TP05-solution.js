const articles = ['Stylo', 'Cahier', 'Gomme', 'Classeur'];
 const recherche = document.querySelector('#recherche');
 const resultats = document.querySelector('#resultats');
 function afficher(liste) {
   resultats.replaceChildren();
   if (!liste.length) {
     const li = document.createElement('li');
     li.textContent = 'Aucun résultat';
     resultats.append(li);
     return;
   }
   for (const nom of liste) {
     const li = document.createElement('li');
     li.textContent = nom;
     resultats.append(li);
   }
 }
 recherche.addEventListener('input', () => {
   const texte = recherche.value.trim().toLowerCase();
   afficher(articles.filter((nom) => nom.toLowerCase().includes(texte)));
 });
 afficher(articles);
