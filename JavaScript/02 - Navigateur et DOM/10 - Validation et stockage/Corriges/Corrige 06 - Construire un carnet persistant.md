# Corrigé 06 — Construire un carnet persistant

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP06-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le traitement vérifie les entrées avant les effets de bord. Pour les données locales, une lecture ou une écriture peut échouer et doit être gérée.

## Solution complète du fichier principal

```js
const CLE = 'js-lot04-carnet';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
function charger() { try {
    const v = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(v) ? v.filter(x => x && Number.isSafeInteger(x.id) && x.id > 0 && typeof x.nom === 'string' && x.nom.trim().length >= 2 && x.nom.trim().length <= 30) : [];
}
catch {
    return [];
} }
let favoris = charger();
function sauvegarder() { try {
    localStorage.setItem(CLE, JSON.stringify(favoris));
    return true;
}
catch {
    return false;
} }
function afficher() { liste.replaceChildren(); for (const f of favoris) {
    const li = document.createElement('li');
    li.append(document.createTextNode(f.nom + ' '));
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'Supprimer';
    b.dataset.id = String(f.id);
    b.setAttribute('aria-label', 'Supprimer ' + f.nom);
    li.append(b);
    liste.append(li);
} }
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(); if (nom.length < 2 || nom.length > 30) {
    message.textContent = 'Nom entre 2 et 30 caractères.';
    return;
} const id = Math.max(0, ...favoris.map(x => x.id)) + 1; favoris.push({ id, nom }); afficher(); message.textContent = sauvegarder() ? 'Favori ajouté.' : 'Ajout visible, mais stockage indisponible.'; champ.value = ''; });
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b || !liste.contains(b))
    return; const id = Number(b.dataset.id); favoris = favoris.filter(f => f.id !== id); afficher(); message.textContent = sauvegarder() ? 'Favori supprimé.' : 'Suppression visible, mais stockage indisponible.'; });
afficher();
```

**Fichier exécutable :** [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP06-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Valider un favori de 2 à 30 caractères.
- Gérer des objets `{ id, nom }` et un rendu DOM.
- Sauvegarder les ajouts et suppressions ; charger et vérifier les données au démarrage.
- Utiliser des identifiants, pas les indices visibles.
- Afficher les échecs de sauvegarde.

## Tests à reproduire

1. Ajouter, supprimer et recharger conserve le bon résultat.
2. Les chaînes vides sont rejetées.
3. Les données corrompues sont ignorées sans plantage.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
