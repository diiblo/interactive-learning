# Corrigé 06 — Assembler un carnet modulaire

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP06-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le fichier principal importe la logique depuis des modules explicites et garde la coordination DOM. Le navigateur résout les chemins via un serveur HTTP.

## Solution complète du fichier principal

```js
import { normaliserNom, ajouterFavori } from './CH11-TP06-modele.mjs';
import { charger, sauver } from './CH11-TP06-stockage.mjs';
import { rendre } from './CH11-TP06-vue.mjs';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let favoris = charger();
const afficher = () => rendre(favoris, liste);
form.addEventListener('submit', e => { e.preventDefault(); const nom = normaliserNom(champ.value); if (nom.length < 2 || nom.length > 30) {
    message.textContent = 'Nom attendu : 2 à 30 caractères';
    return;
} favoris = ajouterFavori(favoris, nom); afficher(); message.textContent = sauver(favoris) ? 'Favori sauvegardé.' : 'Stockage indisponible.'; champ.value = ''; });
liste.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b || !liste.contains(b))
    return; favoris = favoris.filter(f => f.id !== Number(b.dataset.id)); afficher(); message.textContent = sauver(favoris) ? 'Favori supprimé.' : 'Stockage indisponible.'; });
afficher();
```

**Fichier exécutable :** [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP06-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer `normaliserNom` et `ajouterFavori` de `CH11-TP06-modele.mjs`.
- Importer `charger`, `sauver` de `CH11-TP06-stockage.mjs`.
- Importer `rendre` de `CH11-TP06-vue.mjs`.
- Afficher les favoris, en ajouter et en supprimer, sans copier la logique des modules.

## Tests à reproduire

1. L’ajout persiste après rechargement.
2. Une donnée vide n’est pas acceptée.
3. L’élément supprimé est bien retiré du stockage.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
