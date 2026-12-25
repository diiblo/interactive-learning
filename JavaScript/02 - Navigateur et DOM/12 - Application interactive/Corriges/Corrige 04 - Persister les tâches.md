# Corrigé 04 — Persister les tâches

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP04-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le tableau JavaScript reste la source de vérité. La mise à jour du DOM suit chaque changement ; la recherche n’efface aucune donnée.

## Solution complète du fichier principal

```js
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
```

**Fichier exécutable :** [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP04-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Charger les tâches au démarrage depuis `js-lot04-taches`.
- Écarter les objets invalides.
- Sauvegarder après ajout et suppression.
- Signaler une erreur d’écriture au lieu d’affirmer que la sauvegarde a réussi.

## Tests à reproduire

1. Les données valides survivent au rechargement.
2. Un JSON invalide ne casse pas la page.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
