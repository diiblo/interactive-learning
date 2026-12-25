export function rendre(liste, element) {
    element.replaceChildren();
    if (liste.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Aucune tâche pour ce filtre.';
        element.append(li);
        return;
    }
    for (const t of liste) {
        const li = document.createElement('li');
        li.classList.toggle('terminee', t.faite);
        const nom = document.createElement('span');
        nom.textContent = t.titre;
        const priorite = document.createElement('small');
        priorite.className = 'priorite';
        priorite.textContent = t.priorite === 'haute' ? 'Priorité haute' : 'Priorité normale';
        li.append(nom, priorite);
        for (const [action, label] of [['toggle', t.faite ? 'Réactiver' : 'Terminer'], ['modifier', 'Modifier'], ['supprimer', 'Supprimer']]) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.dataset.action = action;
            btn.dataset.id = String(t.id);
            btn.textContent = label;
            btn.setAttribute('aria-label', `${label} ${t.titre}`);
            li.append(btn);
        }
        element.append(li);
    }
}
