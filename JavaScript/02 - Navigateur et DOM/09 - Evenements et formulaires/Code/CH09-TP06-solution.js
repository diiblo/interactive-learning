let articles = [{ id: 1, nom: 'Stylo' }, { id: 2, nom: 'Cahier' }];
 let prochainId = 3;
 const formulaire = document.querySelector('#formulaire');
 const nom = document.querySelector('#nom');
 const recherche = document.querySelector('#recherche');
 const liste = document.querySelector('#liste');
 const compteur = document.querySelector('#compteur');
 const message = document.querySelector('#message');
 function render() {
   const filtre = recherche.value.trim().toLowerCase();
   const visibles = articles.filter((a) => a.nom.toLowerCase().includes(filtre));
   liste.replaceChildren();
   if (!visibles.length) {
     const li = document.createElement('li');
     li.textContent = 'Aucun résultat';
     liste.append(li);
   }
   for (const article of visibles) {
     const li = document.createElement('li');
     const texte = document.createElement('span');
     texte.textContent = article.nom + ' ';
     const bouton = document.createElement('button');
     bouton.type = 'button';
     bouton.textContent = 'Supprimer';
     bouton.dataset.id = String(article.id);
     li.append(texte, bouton);
     liste.append(li);
   }
   compteur.textContent = `${articles.length} article${articles.length > 1 ? 's' : ''}`;
 }
 formulaire.addEventListener('submit', (event) => {
   event.preventDefault();
   const valeur = nom.value.trim();
   if (!valeur) {
     message.textContent = 'Nom obligatoire';
     return;
   }
   articles.push({ id: prochainId++, nom: valeur });
   nom.value = '';
   message.textContent = 'Article ajouté';
   render();
 });
 recherche.addEventListener('input', render);
 liste.addEventListener('click', (event) => {
   const bouton = event.target.closest('button[data-id]');
   if (!bouton || !liste.contains(bouton)) return;
   const id = Number(bouton.dataset.id);
   articles = articles.filter((article) => article.id !== id);
   message.textContent = 'Article supprimé';
   render();
 });
 render();
