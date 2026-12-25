# Corrigé 03 — Rechercher et filtrer sans perdre

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP03-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le tableau JavaScript reste la source de vérité. La mise à jour du DOM suit chaque changement ; la recherche n’efface aucune donnée.

## Solution complète du fichier principal

```js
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
```

**Fichier exécutable :** [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP03-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Ajouter une recherche textuelle insensible à la casse.
- Filtrer avec `toutes`, `actives`, `faites`.
- Basculer le statut d’une tâche par son `id`.
- Garder les tâches sources identiques pendant la recherche.

## Tests à reproduire

1. Recherche et filtre peuvent se cumuler.
2. Le statut reste correct après modification du filtre.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
