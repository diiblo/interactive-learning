# Corrigé 16-06 — Construire un panneau de chargement robuste

## Principe de la solution

Pour une annulation voulue, afficher Annulé plutôt qu’une erreur technique.

**Pourquoi ce choix ?** Le panneau ne reste pas bloqué sur Chargement après une annulation ou une erreur. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH16-TP06-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const chargerBtn=document.querySelector('#action');const annulerBtn=document.querySelector('#annuler');
const statut=document.querySelector('#statut');const liste=document.querySelector('#liste');
let controleur;
async function charger() {
  controleur?.abort(); const courant = new AbortController(); controleur=courant;
  chargerBtn.disabled=true;annulerBtn.disabled=false;statut.textContent='Chargement…';
  try { const reponse=await fetch('/api/livres?delay=350',{signal:courant.signal});
    if(!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const livres=await reponse.json(); if(courant!==controleur)return;
    liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));
    statut.textContent=`${livres.length} livres chargés`;
  } catch(e) {if(courant===controleur) statut.textContent=e.name==='AbortError'?'Chargement annulé':`Erreur : ${e.message}`;}
  finally {if(courant===controleur){chargerBtn.disabled=false;annulerBtn.disabled=true;}}
}
chargerBtn.addEventListener('click',charger);annulerBtn.addEventListener('click',()=>controleur?.abort());charger();
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/16%20-%20Erreurs%20et%20annulation/Code/CH16-TP06-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

## À retenir

Assembler actualisation, messages de chargement, erreur et annulation dans une interface. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/16 - Erreurs et annulation/TP/TP 06 - Construire un panneau de chargement robuste|Retour au TP]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Parcours]]
