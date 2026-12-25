import './style.css';
import {lister,creer,mettreAJour,modifierStatut,supprimer} from './api.js';
import {filtrerEtTrier,verifierFormulaire} from './state.js';
import {afficherLivres} from './ui.js';
const app=document.querySelector('#app');
app.innerHTML=`<main><h1>BookShelf</h1><p>Gérer sa bibliothèque avec JavaScript et une API REST locale.</p>
<form id="livreForm"><input type="hidden" name="id"><label>Titre <input name="titre" maxlength="80" required></label>
<label>Auteur <input name="auteur" maxlength="80" required></label><label>Année <input type="number" name="annee" min="1450" max="2100" value="2024" required></label>
<label>Statut <select name="statut"><option value="a-lire">À lire</option><option value="en-cours">En cours</option><option value="termine">Terminé</option></select></label>
<button id="enregistrer">Enregistrer</button><button type="button" id="effacer">Annuler édition</button></form>
<section aria-label="Recherche"><label>Rechercher <input id="recherche" type="search" placeholder="Titre ou auteur"></label>
<label>Trier <select id="tri"><option value="titre">Titre</option><option value="auteur">Auteur</option></select></label>
<button id="actualiser" type="button">Actualiser</button></section><p id="statut" role="status" aria-live="polite"></p><ul id="liste"></ul></main>`;
const form=document.querySelector('#livreForm');
const liste=document.querySelector('#liste');const statut=document.querySelector('#statut');
const recherche=document.querySelector('#recherche');const tri=document.querySelector('#tri');
const enregistrer=document.querySelector('#enregistrer');const actualiser=document.querySelector('#actualiser');
let livres=[];let chargement;
const dire=(message)=>{statut.textContent=message;};
function render() {
 const visibles=filtrerEtTrier(livres,recherche.value,tri.value);
 afficherLivres(liste,visibles,{
   onModifier(l){form.elements.id.value=l.id;form.elements.titre.value=l.titre;form.elements.auteur.value=l.auteur;form.elements.annee.value=l.annee;form.elements.statut.value=l.statut;form.elements.titre.focus();dire('Modification du livre '+l.titre);},
   async onTerminer(l){try{await modifierStatut(l.id,'termine');await charger();}catch(e){dire(e.message);}},
   async onSupprimer(l){if(!window.confirm(`Supprimer « ${l.titre} » ?`))return;try{await supprimer(l.id);await charger();}catch(e){dire(e.message);}}
 });
 if(visibles.length===0)dire('Aucun livre ne correspond à la recherche');
}
async function charger() {
 chargement?.abort();const courant=new AbortController();chargement=courant;
 actualiser.disabled=true;dire('Chargement des livres…');
 try{livres=await lister({signal:courant.signal});if(courant!==chargement)return;render();if(livres.length)dire(`${livres.length} livre(s) chargé(s)`);}
 catch(e){if(e.name!=='AbortError'&&courant===chargement)dire(`Impossible de charger : ${e.message}`);}
 finally{if(courant===chargement)actualiser.disabled=false;}
}
form.addEventListener('submit',async(e)=>{
 e.preventDefault();const d=Object.fromEntries(new FormData(form));
 const erreur=verifierFormulaire({titre:d.titre,auteur:d.auteur,annee:d.annee});
 if(erreur){dire(erreur);return;}
 const livre={titre:d.titre.trim(),auteur:d.auteur.trim(),annee:Number(d.annee),statut:d.statut};
 enregistrer.disabled=true;dire('Enregistrement…');
 try{if(d.id)await mettreAJour(d.id,livre);else await creer(livre);form.reset();form.elements.id.value='';await charger();}
 catch(e){dire(`Enregistrement refusé : ${e.message}`);}
 finally{enregistrer.disabled=false;}
});
document.querySelector('#effacer').addEventListener('click',()=>{form.reset();form.elements.id.value='';dire('Modification annulée');});
actualiser.addEventListener('click',charger);recherche.addEventListener('input',render);tri.addEventListener('change',render);
charger();
