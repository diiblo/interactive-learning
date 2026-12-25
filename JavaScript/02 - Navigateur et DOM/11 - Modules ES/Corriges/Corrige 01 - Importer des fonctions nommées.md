# Corrigé 01 — Importer des fonctions nommées

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP01-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le fichier principal importe la logique depuis des modules explicites et garde la coordination DOM. Le navigateur résout les chemins via un serveur HTTP.

## Solution complète du fichier principal

```js
import { prixTTC, formatEuro } from './CH11-TP01-outils.mjs';
document.querySelector('#message').textContent = formatEuro(prixTTC(50, 0.2));
```

**Fichier exécutable :** [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP01-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer `prixTTC` et `formatEuro` depuis le module fourni.
- Afficher le TTC de 50 € à 20 % dans `#message`.
- Ne pas redéfinir les fonctions dans le fichier principal.

## Tests à reproduire

1. Le résultat est `60,00 €` en locale française.
2. La page charge bien comme module via HTTP.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
