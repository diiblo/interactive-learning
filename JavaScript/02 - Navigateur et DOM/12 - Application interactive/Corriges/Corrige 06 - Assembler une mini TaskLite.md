# Corrigé 06 — Assembler une mini TaskLite

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP06-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le tableau JavaScript reste la source de vérité. La mise à jour du DOM suit chaque changement ; la recherche n’efface aucune donnée.

## Solution complète du fichier principal

```js
const CLE = 'js-lot04-mini-tasklite';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message'), recherche = document.querySelector('#recherche'), filtre = document.querySelector('#filtre'), compteur = document.querySelector('#compteur');
function charger() { try {
    const data = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(data) ? data.filter(t => t && Number.isSafeInteger(t.id) && t.id > 0 && typeof t.titre === 'string' && t.titre.trim().length >= 3 && t.titre.trim().length <= 80 && typeof t.faite === 'boolean') : [];
}
catch {
    return [];
} }
let taches = charger();
function sauver() { try {
    localStorage.setItem(CLE, JSON.stringify(taches));
    message.textContent = 'Modification sauvegardée.';
}
catch {
    message.textContent = 'Modification locale non sauvegardée.';
} }
function afficher() { liste.replaceChildren(); const subset = taches.filter(t => (filtre.value === 'toutes' || (filtre.value === 'faites' ? t.faite : !t.faite)) && t.titre.toLowerCase().includes(recherche.value.trim().toLowerCase())); for (const t of subset) {
    const li = document.createElement('li');
    li.append(document.createTextNode(`${t.faite ? '✓ ' : ''}${t.titre} `));
    for (const [a, txt] of [['toggle', 'Basculer'], ['supprimer', 'Supprimer']]) {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.action = a;
        b.dataset.id = String(t.id);
        b.textContent = txt;
        b.setAttribute('aria-label', `${txt} ${t.titre}`);
        li.append(b);
    }
    liste.append(li);
} if (!subset.length) {
    const li = document.createElement('li');
    li.textContent = 'Aucune tâche à afficher.';
    liste.append(li);
} compteur.textContent = `${taches.length} tâche(s), ${taches.filter(t => t.faite).length} terminée(s).`; }
form.addEventListener('submit', e => { e.preventDefault(); const titre = champ.value.trim(); if (titre.length < 3 || titre.length > 80) {
    message.textContent = 'Titre : 3 à 80 caractères.';
    return;
} taches = [...taches, { id: Math.max(0, ...taches.map(t => t.id)) + 1, titre, faite: false }]; champ.value = ''; afficher(); sauver(); champ.focus(); });
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b || !liste.contains(b))
    return; const id = Number(b.dataset.id); taches = b.dataset.action === 'toggle' ? taches.map(t => t.id === id ? { ...t, faite: !t.faite } : t) : taches.filter(t => t.id !== id); afficher(); sauver(); });
for (const ctrl of [recherche, filtre])
    ctrl.addEventListener('input', afficher);
afficher();
```

**Fichier exécutable :** [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP06-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Ajouter une tâche validée (3 à 80 caractères).
- Basculer et supprimer par identifiant ; filtre toutes/actives/terminées.
- Sauvegarder les modifications et recharger proprement.
- Afficher les statistiques, les messages et le cas où la liste est vide.

## Tests à reproduire

1. Les opérations fonctionnent après application d’un filtre.
2. Un rechargement conserve les tâches.
3. Le texte utilisateur est rendu de manière sûre.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
