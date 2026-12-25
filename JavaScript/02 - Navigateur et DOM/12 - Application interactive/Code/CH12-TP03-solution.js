const recherche = document.querySelector('#recherche'), filtre = document.querySelector('#filtre'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let taches = [{ id: 1, titre: 'Apprendre JS', faite: false }, { id: 2, titre: 'Réviser DOM', faite: true }, { id: 3, titre: 'Tester un formulaire', faite: false }];
function afficher() { liste.replaceChildren(); const visibles = taches.filter(t => (filtre.value === 'toutes' || (filtre.value === 'faites' ? t.faite : !t.faite)) && t.titre.toLowerCase().includes(recherche.value.trim().toLowerCase())); for (const t of visibles) {
    const li = document.createElement('li');
    li.append(document.createTextNode(`${t.titre} ${t.faite ? '✓' : ''} `));
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'Basculer';
    b.dataset.id = String(t.id);
    li.append(b);
    liste.append(li);
} message.textContent = `${visibles.length} affichée(s), ${taches.length} au total.`; }
for (const ctrl of [recherche, filtre])
    ctrl.addEventListener('input', afficher);
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b)
    return; const id = Number(b.dataset.id); taches = taches.map(t => t.id === id ? { ...t, faite: !t.faite } : t); afficher(); });
afficher();
