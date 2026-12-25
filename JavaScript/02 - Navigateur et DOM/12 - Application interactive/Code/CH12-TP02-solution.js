const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let taches = [];
function afficher() { liste.replaceChildren(); for (const t of taches) {
    const li = document.createElement('li');
    li.textContent = t.titre;
    liste.append(li);
} message.textContent = `${taches.length} tâche(s).`; }
form.addEventListener('submit', e => { e.preventDefault(); const titre = champ.value.trim(); if (!titre) {
    message.textContent = 'Titre requis.';
    return;
} taches = [...taches, { id: Math.max(0, ...taches.map(x => x.id)) + 1, titre, faite: false }]; champ.value = ''; afficher(); });
afficher();
