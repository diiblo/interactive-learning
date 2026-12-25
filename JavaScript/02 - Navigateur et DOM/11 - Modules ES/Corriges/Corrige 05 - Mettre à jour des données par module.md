# Corrigé 05 — Mettre à jour des données par module

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP05-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le fichier principal importe la logique depuis des modules explicites et garde la coordination DOM. Le navigateur résout les chemins via un serveur HTTP.

## Solution complète du fichier principal

```js
import { ajouterProduit, produitsDisponibles } from './CH11-TP05-catalogue.mjs';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), quantite = document.querySelector('#quantite'), liste = document.querySelector('#liste'), message = document.querySelector('#message');
let produits = [{ id: 1, nom: 'Stylo', stock: 5 }];
function afficher() { liste.replaceChildren(); for (const p of produitsDisponibles(produits)) {
    const li = document.createElement('li');
    li.textContent = `${p.nom} (${p.stock})`;
    liste.append(li);
} }
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(), stock = Number(quantite.value); if (!nom || !quantite.value.trim() || !Number.isInteger(stock) || stock < 0) {
    message.textContent = 'Produit ou stock invalide.';
    return;
} produits = ajouterProduit(produits, nom, stock); message.textContent = 'Produit ajouté.'; afficher(); });
afficher();
```

**Fichier exécutable :** [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP05-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer `ajouterProduit` et `produitsDisponibles` depuis `CH11-TP05-catalogue.mjs`.
- Sur envoi, ajouter un produit non vide au tableau.
- Afficher seulement les produits en stock via `createElement`.

## Tests à reproduire

1. Un produit ajouté en stock apparaît.
2. Un produit sans stock n’apparaît pas.
3. La collection source est distincte du DOM.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
