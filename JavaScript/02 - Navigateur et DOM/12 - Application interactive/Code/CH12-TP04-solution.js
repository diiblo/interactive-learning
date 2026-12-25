const CLE = 'js-lot04-taches';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
function charger() { try {
    const v = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(v) ? v.filter(t => t && Number.isSafeInteger(t.id) && t.id > 0 && typeof t.titre === 'string' && t.titre.trim().length > 0 && typeof t.faite === 'boolean') : [];
}
catch {
    return [];
} }
let taches = charger();
function sauvegarder() { try {
    localStorage.setItem(CLE, JSON.stringify(taches));
    return true;
}
catch {
    return false;
} }
function afficher() { liste.replaceChildren(); for (const t of taches) {
    const li = document.createElement('li');
    li.append(document.createTextNode(t.titre + ' '));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Supprimer';
    btn.dataset.id = String(t.id);
    li.append(btn);
    liste.append(li);
} }
form.addEventListener('submit', e => { e.preventDefault(); const titre = champ.value.trim(); if (!titre) {
    message.textContent = 'Titre requis.';
    return;
} taches = [...taches, { id: Math.max(0, ...taches.map(x => x.id)) + 1, titre, faite: false }]; afficher(); message.textContent = sauvegarder() ? 'Ajout sauvegardé.' : 'Ajout visible mais pas enregistré.'; champ.value = ''; });
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b)
    return; taches = taches.filter(t => t.id !== Number(b.dataset.id)); afficher(); message.textContent = sauvegarder() ? 'Suppression sauvegardée.' : 'Suppression visible mais pas enregistrée.'; });
afficher();
