# Corrigé 06 — Mini-catalogue interactif

> À lire après une tentative réelle du TP.

## Démarche

Un état en mémoire (`articles`) est affiché par une fonction unique. L’ajout et la suppression déclenchent le même `render`. Le stockage permanent attend le chapitre 10.

## Solution JavaScript

```js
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
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP06-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP06-solution.js|le script solution]].

- [ ] Les deux articles sont visibles au démarrage.
- [ ] Un article ajouté apparaît, même avec recherche active s’il correspond.
- [ ] La suppression ne touche qu’au bon identifiant.
- [ ] Une entrée vide ne crée aucun article.
- [ ] Le compteur reflète le nombre total, pas seulement les résultats filtrés.

## Erreurs possibles

- Attacher plusieurs fois le même écouteur après un rendu.
- Oublier `preventDefault()` sur le formulaire ou utiliser un sélecteur incorrect.

**Retour :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/TP/TP 06 - Mini-catalogue interactif|revenir à l’énoncé]].
