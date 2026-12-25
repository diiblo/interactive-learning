# Corrigé 02 — Relier formulaire et vue

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP02-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le tableau JavaScript reste la source de vérité. La mise à jour du DOM suit chaque changement ; la recherche n’efface aucune donnée.

## Solution complète du fichier principal

```js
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
```

**Fichier exécutable :** [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP02-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Conserver `taches` comme source de vérité.
- À chaque `submit`, valider puis ajouter une tâche.
- Reconstruire le DOM avec `createElement`.
- Afficher le nombre total.

## Tests à reproduire

1. Deux tâches ajoutées sont visibles.
2. Le champ vide est refusé.
3. Le compteur reflète le tableau.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
