# Corrigé 16-04 — Éviter les résultats de recherche périmés

## Principe de la solution

Garder le contrôleur dans une variable hors du callback.

**Pourquoi ce choix ?** Seule la recherche la plus récente met à jour la liste. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH16-TP04-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const champ = document.querySelector('#terme');
const statut = document.querySelector('#statut');
const liste = document.querySelector('#liste');
let controleur;
async function rechercher() {
  controleur?.abort();
  const courant = new AbortController(); controleur = courant;
  const url = new URL('/api/livres', location.origin); url.searchParams.set('q',champ.value.trim());
  url.searchParams.set('delay', champ.value.length === 1 ? '350' : '20');
  statut.textContent='Recherche…';
  try {
    const r=await fetch(url,{signal:courant.signal});
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const livres=await r.json();
    if (courant!==controleur) return;
    liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));
    statut.textContent=`${livres.length} résultat(s)`;
  } catch(e) { if (e.name !== 'AbortError' && courant===controleur) statut.textContent=`Erreur : ${e.message}`; }
}
champ.addEventListener('input',rechercher); rechercher();
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/16%20-%20Erreurs%20et%20annulation/Code/CH16-TP04-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

## À retenir

Faire une recherche à chaque saisie sans afficher un ancien résultat plus tardif. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/16 - Erreurs et annulation/TP/TP 04 - Éviter les résultats de recherche périmés|Retour au TP]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Parcours]]
