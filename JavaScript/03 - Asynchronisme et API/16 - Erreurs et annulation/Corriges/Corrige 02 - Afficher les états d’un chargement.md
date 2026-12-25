# Corrigé 16-02 — Afficher les états d’un chargement

## Principe de la solution

Mettre la remise en état du bouton dans finally.

**Pourquoi ce choix ?** Le bouton se réactive même lorsque le serveur renvoie une erreur. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH16-TP02-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const bouton = document.querySelector('#action');
const statut = document.querySelector('#statut');
const liste = document.querySelector('#liste');
async function charger() {
  bouton.disabled = true; statut.textContent = 'Chargement…'; liste.replaceChildren();
  try {
    const reponse = await fetch('/api/livres');
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const livres = await reponse.json();
    for (const livre of livres) { const li=document.createElement('li'); li.textContent=livre.titre; liste.append(li); }
    statut.textContent = `${livres.length} livre(s) affiché(s)`;
  } catch (erreur) { statut.textContent = `Erreur : ${erreur.message}`; }
  finally { bouton.disabled = false; }
}
bouton.addEventListener('click',charger); charger();
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/16%20-%20Erreurs%20et%20annulation/Code/CH16-TP02-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

## À retenir

Créer une page avec un bouton Actualiser, un statut et une liste de titres. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/16 - Erreurs et annulation/TP/TP 02 - Afficher les états d’un chargement|Retour au TP]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Parcours]]
