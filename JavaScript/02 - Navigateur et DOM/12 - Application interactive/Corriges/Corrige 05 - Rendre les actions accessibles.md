# Corrigé 05 — Rendre les actions accessibles

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP05-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le tableau JavaScript reste la source de vérité. La mise à jour du DOM suit chaque changement ; la recherche n’efface aucune donnée.

## Solution complète du fichier principal

```js
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let taches = [];
function afficher() { liste.replaceChildren(); for (const t of taches) {
    const li = document.createElement('li');
    li.append(document.createTextNode(`${t.titre} ${t.faite ? '✓' : ''} `));
    for (const [action, texte] of [['toggle', 'Terminer'], ['supprimer', 'Supprimer']]) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.action = action;
        btn.dataset.id = String(t.id);
        btn.setAttribute('aria-label', `${texte} ${t.titre}`);
        btn.textContent = texte;
        li.append(btn);
    }
    liste.append(li);
} }
form.addEventListener('submit', e => { e.preventDefault(); const titre = champ.value.trim(); if (!titre) {
    message.textContent = 'Titre requis.';
    return;
} taches = [...taches, { id: Math.max(0, ...taches.map(x => x.id)) + 1, titre, faite: false }]; afficher(); message.textContent = `Tâche ${titre} ajoutée.`; champ.value = ''; champ.focus(); });
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b || !liste.contains(b))
    return; const id = Number(b.dataset.id); const t = taches.find(x => x.id === id); if (!t)
    return; if (b.dataset.action === 'supprimer') {
    taches = taches.filter(x => x.id !== id);
    message.textContent = `Tâche ${t.titre} supprimée.`;
}
else {
    taches = taches.map(x => x.id === id ? { ...x, faite: !x.faite } : x);
    message.textContent = `État de ${t.titre} modifié.`;
} afficher(); });
afficher();
```

**Fichier exécutable :** [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP05-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Ajouter une tâche depuis un formulaire labelisé.
- Créer un bouton `Terminer` et un bouton `Supprimer` avec `aria-label` incluant le titre.
- Mettre à jour `role="status"` après chaque action.
- Remettre le focus sur la saisie après ajout.

## Tests à reproduire

1. Les boutons sont accessibles au clavier.
2. Une suppression annonce la tâche concernée.
3. Les textes utilisateur ne passent pas par `innerHTML`.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
