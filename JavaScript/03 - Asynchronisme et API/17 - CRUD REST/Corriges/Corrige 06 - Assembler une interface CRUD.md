# Corrigé 17-06 — Assembler une interface CRUD

## Principe de la solution

Afficher les données avec textContent et ne jamais faire confiance à une saisie client.

**Pourquoi ce choix ?** Toute modification se répercute après la réponse HTTP ; pas de suppression optimiste non confirmée. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH17-TP06-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const form=document.querySelector('#form');const liste=document.querySelector('#liste');const statut=document.querySelector('#statut');
async function appel(url,opts={}) {const r=await fetch(url,opts);if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.status===204?null:r.json();}
async function rafraichir() {const livres=await appel('/api/livres');liste.replaceChildren();
 for (const livre of livres) {const li=document.createElement('li');const nom=document.createElement('span');nom.textContent=`${livre.titre} — ${livre.auteur} `;
 const changer=document.createElement('button');changer.textContent='Terminer';changer.type='button';changer.addEventListener('click',async()=>{try{await appel(`/api/livres/${livre.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({statut:'termine'})});await rafraichir();}catch(e){statut.textContent=e.message;}});
 const supprimer=document.createElement('button');supprimer.type='button';supprimer.textContent='Supprimer';supprimer.addEventListener('click',async()=>{if(!confirm(`Supprimer ${livre.titre} ?`))return;try{await appel(`/api/livres/${livre.id}`,{method:'DELETE'});await rafraichir();}catch(e){statut.textContent=e.message;}});
 li.append(nom,changer,supprimer);liste.append(li);}statut.textContent=`${livres.length} livre(s)`;}
form.addEventListener('submit',async(e)=>{e.preventDefault();const titre=form.elements.titre.value.trim();const auteur=form.elements.auteur.value.trim();const annee=Number(form.elements.annee.value);
 if(!titre||!auteur||!Number.isInteger(annee)){statut.textContent='Saisie incorrecte';return;}
 try{await appel('/api/livres',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre,auteur,annee,statut:'a-lire'})});form.reset();await rafraichir();}catch(e){statut.textContent=e.message;}});
rafraichir().catch(e=>{statut.textContent=e.message;});
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/17%20-%20CRUD%20REST/Code/CH17-TP06-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

## À retenir

Créer une page qui liste, crée, renomme et supprime des livres via l’API. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/17 - CRUD REST/TP/TP 06 - Assembler une interface CRUD|Retour au TP]] · [[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Parcours]]
