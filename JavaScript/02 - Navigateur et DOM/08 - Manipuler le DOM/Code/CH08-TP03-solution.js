const articles = ['Stylo', 'Cahier', 'Gomme'];
 const liste = document.querySelector('#liste');
 for (const nom of articles) {
   const li = document.createElement('li');
   li.textContent = nom;
   liste.append(li);
 }
