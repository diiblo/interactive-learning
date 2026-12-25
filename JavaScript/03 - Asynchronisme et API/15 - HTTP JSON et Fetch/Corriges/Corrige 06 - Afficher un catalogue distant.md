# Corrigé 15-06 — Afficher un catalogue distant

## Démarche

Les éléments DOM sont créés avec createElement et ajoutés via append.

Le code de référence se trouve dans `Code/CH15-TP06-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
const form = document.querySelector('#recherche');
const champ = document.querySelector('#terme');
const liste = document.querySelector('#livres');
const statut = document.querySelector('#statut');

async function afficherLivres(terme = '') {
  statut.textContent = 'Chargement…';
  liste.replaceChildren();
  try {
    const url = new URL('/api/livres', window.location.origin);
    url.searchParams.set('q', terme);
    const reponse = await fetch(url);
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const livres = await reponse.json();
    if (!Array.isArray(livres)) throw new Error('Format inattendu');
    for (const livre of livres) {
      if (typeof livre.titre !== 'string') throw new Error('Donnée incorrecte');
      const li = document.createElement('li');
      li.textContent = livre.titre;
      liste.append(li);
    }
    statut.textContent = `${livres.length} livre(s)`;
  } catch (erreur) {
    statut.textContent = `Lecture impossible : ${erreur.message}`;
  }
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  afficherLivres(champ.value.trim());
});
afficherLivres();
```

## Vérifier la correction

Lancer l’API locale et ouvrir `http://127.0.0.1:5605/03 - Asynchronisme et API/15 - HTTP JSON et Fetch/Code/CH15-TP06-corrige.html`. Essayer une recherche qui ne renvoie rien et arrêter le serveur pour tester l’erreur réseau.

**À retenir :** relier Fetch et DOM sans injection HTML. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/TP/TP 06 - Afficher un catalogue distant|Retour à l’énoncé]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Parcours du chapitre]]
