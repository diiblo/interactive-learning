# Corrigé 03 — Observer une portée de module

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP03-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le fichier principal importe la logique depuis des modules explicites et garde la coordination DOM. Le navigateur résout les chemins via un serveur HTTP.

## Solution complète du fichier principal

```js
import { incrementer, lire } from './CH11-TP03-compteur.mjs';
const bouton = document.querySelector('#theme');
const message = document.querySelector('#message');
message.textContent = 'Compteur : ' + lire();
bouton.addEventListener('click', () => { message.textContent = 'Compteur : ' + incrementer(); });
```

**Fichier exécutable :** [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP03-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer `incrementer` et `lire` du module de compteur fourni.
- Mettre à jour le nombre à chaque clic.
- Afficher la valeur après trois clics.
- Vérifier que `window.compteur` n’existe pas.

## Tests à reproduire

1. Le compteur vaut 3 après trois clics.
2. Aucune variable globale `compteur` créée.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
