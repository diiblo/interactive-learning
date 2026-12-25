import { nouvelleTache, changerTitre, basculer, supprimer, selectionner } from './modele.mjs';
import { charger, sauvegarder } from './stockage.mjs';
import { rendre } from './vue.mjs';
const form = document.querySelector('#ajout'), champ = document.querySelector('#titre'), priorite = document.querySelector('#priorite'), liste = document.querySelector('#liste'), recherche = document.querySelector('#recherche'), filtre = document.querySelector('#filtre'), message = document.querySelector('#message'), compteur = document.querySelector('#compteur');
let taches = charger();
function afficher() { rendre(selectionner(taches, filtre.value, recherche.value), liste); compteur.textContent = `${taches.length} tâche(s) · ${taches.filter(t => t.faite).length} terminée(s)`; }
function persister(texte) { message.textContent = sauvegarder(taches) ? texte : `${texte} Attention : stockage local indisponible.`; }
form.addEventListener('submit', e => { e.preventDefault(); try {
    taches = nouvelleTache(taches, champ.value, priorite.value);
}
catch (err) {
    message.textContent = err.message;
    champ.focus();
    return;
} const titre = champ.value.trim(); champ.value = ''; afficher(); persister(`Tâche ${titre} ajoutée.`); champ.focus(); });
liste.addEventListener('click', e => {
    const b = e.target.closest('button[data-action][data-id]');
    if (!b || !liste.contains(b))
        return;
    const id = Number(b.dataset.id);
    const t = taches.find(x => x.id === id);
    if (!t)
        return;
    const action = b.dataset.action;
    try {
        if (action === 'toggle')
            taches = basculer(taches, id);
        else if (action === 'supprimer')
            taches = supprimer(taches, id);
        else if (action === 'modifier') {
            const nouveau = window.prompt(`Modifier « ${t.titre} »`, t.titre);
            if (nouveau === null)
                return;
            taches = changerTitre(taches, id, nouveau);
        }
        else
            return;
    }
    catch (err) {
        message.textContent = err.message;
        return;
    }
    afficher();
    persister(`Tâche ${t.titre} : action ${action} effectuée.`);
});
recherche.addEventListener('input', afficher);
filtre.addEventListener('change', afficher);
afficher();
