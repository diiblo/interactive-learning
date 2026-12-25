export function rendre(liste, element) { element.replaceChildren(); for (const item of liste) {
    const li = document.createElement('li');
    li.append(document.createTextNode(item.nom + ' '));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Supprimer';
    btn.dataset.id = String(item.id);
    btn.setAttribute('aria-label', 'Supprimer ' + item.nom);
    li.append(btn);
    element.append(li);
} }
