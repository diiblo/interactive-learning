# Corrigé 04 — Séparer logique et affichage

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP04-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le fichier principal importe la logique depuis des modules explicites et garde la coordination DOM. Le navigateur résout les chemins via un serveur HTTP.

## Solution complète du fichier principal

```js
import { calculerTotal } from './CH11-TP04-calcul.mjs';
import { rendreMontant } from './CH11-TP04-vue.mjs';
const form = document.querySelector('#form'), champ = document.querySelector('#champ'), quantite = document.querySelector('#quantite'), message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); try {
    if (!champ.value.trim() || !quantite.value.trim())
        throw new Error('Champs requis');
    rendreMontant(message, calculerTotal(Number(champ.value), Number(quantite.value)));
}
catch (err) {
    message.textContent = err.message;
} });
```

**Fichier exécutable :** [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP04-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer `calculerTotal` depuis `CH11-TP04-calcul.mjs`.
- Importer `rendreMontant` depuis `CH11-TP04-vue.mjs`.
- Sur soumission, lire prix et quantité, refuser les valeurs invalides.
- Afficher le total calculé avec le module de vue.

## Tests à reproduire

1. Le total 12 × 3 vaut 36 €.
2. Un prix négatif est refusé.
3. Le rendu n’exécute aucun HTML utilisateur.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
